import { useState } from 'react';
import {
  CONTACT_CONTENT,
  NAV_LINKS,
  TICKER_PHRASES,
  buildWhatsAppUrl,
} from '../data/farmContent';
import { useReveal } from '../hooks/useReveal';
import { FarmPhoto } from './FarmPhoto';
import { PinIcon, WhatsAppIcon } from './Icons';

export function ContactFooter() {
  const { ref, visible } = useReveal();
  const [tickerPaused, setTickerPaused] = useState(false);
  const [socialNotice, setSocialNotice] = useState('');

  const whatsappUrl = buildWhatsAppUrl(
    'Halo NMK Farm, saya ingin tanya stok sapi dan jadwal kunjungan ke kandang.'
  );

  // TODO: Ganti href="#" dengan tautan resmi Instagram & Facebook saat akun tersedia.
  const handlePendingSocial = (platform) => (event) => {
    event.preventDefault();
    setSocialNotice(`Akun ${platform} NMK Farm segera hadir. Gunakan WhatsApp untuk respon cepat.`);
  };

  return (
    <div className="contact-screen">
      <section
        id="kontak"
        className="contact-main"
        aria-labelledby="contact-heading"
      >
        <div
          ref={ref}
          className={`container contact-grid reveal-block ${visible ? 'is-visible' : ''}`}
        >
          <div>
            <h2 id="contact-heading" className="display-heading contact-title">
              {CONTACT_CONTENT.title}
            </h2>
            <p className="contact-cta-copy">{CONTACT_CONTENT.ctaCopy}</p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <WhatsAppIcon size={18} />
              <span>{CONTACT_CONTENT.primaryCta}</span>
            </a>

            <dl className="contact-details">
              <div className="contact-detail-row">
                <dt>Alamat Kandang</dt>
                <dd>
                  {CONTACT_CONTENT.address}{' '}
                  <a
                    href={CONTACT_CONTENT.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    <PinIcon size={14} /> Buka di Peta
                  </a>
                </dd>
              </div>

              <div className="contact-detail-row">
                <dt>WhatsApp Business</dt>
                <dd>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    {CONTACT_CONTENT.whatsappDisplay}
                  </a>
                </dd>
              </div>

              <div className="contact-detail-row">
                <dt>Media Sosial</dt>
                <dd>
                  <div className="social-links">
                    <a
                      href="#"
                      className="social-link-pending"
                      onClick={handlePendingSocial('Instagram')}
                    >
                      Instagram (Segera hadir)
                    </a>
                    <a
                      href="#"
                      className="social-link-pending"
                      onClick={handlePendingSocial('Facebook')}
                    >
                      Facebook (Segera hadir)
                    </a>
                  </div>
                  {socialNotice && (
                    <p className="social-note" role="status" aria-live="polite">
                      {socialNotice}
                    </p>
                  )}
                </dd>
              </div>
            </dl>
          </div>

          <div className="contact-visual">
            <FarmPhoto
              src={CONTACT_CONTENT.image.src}
              alt={CONTACT_CONTENT.image.alt}
              width={CONTACT_CONTENT.image.width}
              height={CONTACT_CONTENT.image.height}
              aspectRatio="1200 / 900"
              fallbackLabel="Kandang NMK Farm · Duren, Tengaran"
            />
          </div>
        </div>
      </section>

      <div>
        <div className="ticker-band" aria-label="Sorotan NMK Farm">
          <div className="ticker-viewport">
            <div className={`ticker-track ${tickerPaused ? 'is-paused' : ''}`}>
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  style={{ display: 'flex', gap: '2.5rem' }}
                >
                  {TICKER_PHRASES.map((phrase) => (
                    <span key={`${dupIndex}-${phrase}`} className="ticker-item">
                      {phrase}
                      <span className="ticker-sep" aria-hidden="true">
                        /
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="ticker-control"
            aria-pressed={tickerPaused}
            onClick={() => setTickerPaused((prev) => !prev)}
          >
            {tickerPaused ? 'Putar' : 'Jeda'}
          </button>
        </div>

        <footer className="site-footer">
          <div className="container footer-inner">
            <div className="footer-brand">
              <img
                src="/nmk-logo.png"
                alt="Logo NMK Farm"
                width={52}
                height={33}
                className="logo-mark"
              />
              <p className="footer-copy">
                © NMK Farm – Ternak Sapi | Dikelola oleh Nanang Marvin Kurniawan
              </p>
            </div>

            <nav className="footer-nav" aria-label="Tautan footer">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="footer-link">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </footer>
      </div>
    </div>
  );
}
