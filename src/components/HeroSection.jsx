import { HERO_CONTENT } from '../data/farmContent';
import { FarmPhoto } from './FarmPhoto';

export function HeroSection() {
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

      <div className="container hero-center-stage">
        <h1 id="hero-heading" className="display-heading hero-wordmark">
          NMK FARM
        </h1>
      </div>
    </section>
  );
}
