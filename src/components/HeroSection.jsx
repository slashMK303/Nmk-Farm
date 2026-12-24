import { HERO_CONTENT, buildWhatsAppUrl } from '../data/farmContent';
import { FarmPhoto } from './FarmPhoto';
import { WhatsAppIcon } from './Icons';

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(
    'Halo NMK Farm, saya ingin konsultasi ketersediaan sapi dan jadwal kunjungan kandang.'
  );

  return (
    <section id="beranda" className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-media">
        <FarmPhoto
          src={HERO_CONTENT.image.src}
          alt={HERO_CONTENT.image.alt}
          width={HERO_CONTENT.image.width}
          height={HERO_CONTENT.image.height}
          priority
          fallbackLabel={HERO_CONTENT.image.caption}
        />
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="container hero-content">
        <p className="hero-location">{HERO_CONTENT.locationLabel}</p>
        <h1 id="hero-heading" className="display-heading hero-headline">
          {HERO_CONTENT.headline}
        </h1>
        <p className="hero-subheadline">{HERO_CONTENT.subheadline}</p>

        <div className="hero-actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <WhatsAppIcon size={18} />
            <span>{HERO_CONTENT.primaryCta}</span>
          </a>
          <a href="#tentang-kami" className="btn btn-secondary">
            {HERO_CONTENT.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
