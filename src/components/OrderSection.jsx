import { useEffect, useState } from 'react';
import { ORDER_STEPS_CONTENT, buildWhatsAppUrl } from '../data/farmContent';
import { useReveal } from '../hooks/useReveal';
import { WhatsAppIcon } from './Icons';

const NEEDS_OPTIONS = [
  'Sapi Kurban',
  'Sapi Akikah & Hajatan',
  'Kemitraan Pedagang',
];

const INSPECTION_OPTIONS = [
  'Survei langsung ke kandang Tengaran',
  'Foto dan video terbaru via WhatsApp',
];

const DELIVERY_OPTIONS = [
  'Diantar ke lokasi pembeli',
  'Ambil sendiri di kandang',
];

export function OrderSection({ selectedTopic }) {
  const { ref, visible } = useReveal();
  const [buyerName, setBuyerName] = useState('');
  const [needType, setNeedType] = useState('Sapi Kurban');
  const [inspectionMode, setInspectionMode] = useState(INSPECTION_OPTIONS[0]);
  const [deliveryMode, setDeliveryMode] = useState(DELIVERY_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [copyFeedback, setCopyFeedback] = useState('');

  useEffect(() => {
    if (selectedTopic && NEEDS_OPTIONS.includes(selectedTopic)) {
      setNeedType(selectedTopic);
    }
  }, [selectedTopic]);

  const trimmedName = buyerName.trim();
  const formattedMessage = [
    `Halo NMK Farm, perkenalkan saya ${trimmedName || 'calon pembeli'}.`,
    `Kebutuhan: ${needType}`,
    `Pantau sapi: ${inspectionMode}`,
    `Pengambilan: ${deliveryMode}`,
    notes.trim() ? `Catatan: ${notes.trim()}` : null,
    'Mohon info stok sapi yang tersedia dan kisaran harganya.',
  ]
    .filter(Boolean)
    .join('\n');

  const validateForSend = () => {
    if (trimmedName.length > 0 && trimmedName.length < 2) {
      setFormError('Nama minimal 2 huruf jika diisi.');
      return false;
    }
    setFormError('');
    return true;
  };

  const handleOpenWhatsApp = (event) => {
    event.preventDefault();
    if (!validateForSend()) {
      return;
    }
    const url = buildWhatsAppUrl(formattedMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!validateForSend()) {
      return;
    }
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopyFeedback('Teks pesan berhasil disalin.');
    } catch {
      setCopyFeedback('Gagal menyalin otomatis. Silakan salin dari pratinjau pesan.');
    }
  };

  return (
    <section
      id="cara-pesan"
      className="order-section"
      aria-labelledby="order-heading"
    >
      <div
        ref={ref}
        className={`container order-layout reveal-block ${visible ? 'is-visible' : ''}`}
      >
        <div>
          <h2 id="order-heading" className="display-heading order-title">
            {ORDER_STEPS_CONTENT.title}
          </h2>

          <ol className="steps-list">
            {ORDER_STEPS_CONTENT.steps.map((step) => (
              <li key={step.number} className="step-row">
                <span className="step-number" aria-hidden="true">
                  {step.number}
                </span>
                <div>
                  <h3 className="step-name">{step.title}</h3>
                  <p className="step-desc">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="inquiry-panel" aria-labelledby="inquiry-heading">
          <h3 id="inquiry-heading" className="display-heading inquiry-title">
            Siapkan Pesan Konsultasi
          </h3>
          <p className="inquiry-subtitle">
            Pilih kebutuhan Anda di bawah ini untuk langsung membuka WhatsApp NMK Farm dengan format pesan yang rapi.
          </p>

          <form className="form-stack" onSubmit={handleOpenWhatsApp} noValidate>
            <div className="field-group">
              <label htmlFor="buyer-name" className="field-label">
                Nama Anda (opsional)
              </label>
              <input
                id="buyer-name"
                type="text"
                className="field-input"
                placeholder="Nama panggilan atau panitia"
                value={buyerName}
                onChange={(e) => {
                  setBuyerName(e.target.value);
                  if (formError) setFormError('');
                }}
              />
              {formError && (
                <p className="field-error" role="alert">
                  {formError}
                </p>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="need-type" className="field-label">
                Kebutuhan Sapi
              </label>
              <select
                id="need-type"
                className="field-select"
                value={needType}
                onChange={(e) => setNeedType(e.target.value)}
              >
                {NEEDS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row-2">
              <div className="field-group">
                <label htmlFor="inspection-mode" className="field-label">
                  Cara Cek Sapi
                </label>
                <select
                  id="inspection-mode"
                  className="field-select"
                  value={inspectionMode}
                  onChange={(e) => setInspectionMode(e.target.value)}
                >
                  {INSPECTION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="delivery-mode" className="field-label">
                  Pengambilan / Pengantaran
                </label>
                <select
                  id="delivery-mode"
                  className="field-select"
                  value={deliveryMode}
                  onChange={(e) => setDeliveryMode(e.target.value)}
                >
                  {DELIVERY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="buyer-notes" className="field-label">
                Catatan Tambahan (opsional)
              </label>
              <textarea
                id="buyer-notes"
                className="field-textarea"
                placeholder="Perkiraan bobot, jumlah ekor, atau rencana tanggal antar"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="field-group">
              <span className="field-label">Pratinjau Pesan</span>
              <div className="message-preview" aria-live="polite">
                {formattedMessage}
              </div>
            </div>

            <div className="inquiry-actions">
              <button type="submit" className="btn btn-primary">
                <WhatsAppIcon size={17} />
                <span>Kirim ke WhatsApp</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCopyMessage}
              >
                Salin Teks Pesan
              </button>
            </div>

            {copyFeedback && (
              <p className="status-feedback" role="status" aria-live="polite">
                {copyFeedback}
              </p>
            )}
          </form>
        </aside>
      </div>
    </section>
  );
}
