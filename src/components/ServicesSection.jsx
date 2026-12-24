import { ADVANTAGES_CONTENT, SERVICES_CONTENT } from '../data/farmContent';
import { useReveal } from '../hooks/useReveal';
import { FarmPhoto } from './FarmPhoto';

export function ServicesSection({ onSelectTopic }) {
  const { ref: servicesRef, visible: servicesVisible } = useReveal();
  const { ref: advantagesRef, visible: advantagesVisible } = useReveal();

  const [featuredService, ...secondaryServices] = SERVICES_CONTENT.items;

  return (
    <>
      <section
        id="layanan"
        className="services-screen"
        aria-labelledby="services-heading"
      >
        <div
          ref={servicesRef}
          className={`container services-screen-inner reveal-block ${servicesVisible ? 'is-visible' : ''}`}
        >
          <div className="services-intro">
            <h2 id="services-heading" className="display-heading services-title">
              {SERVICES_CONTENT.title}
            </h2>
          </div>

          <div className="services-showcase">
            {featuredService && (
              <article className="service-feature-panel">
                <div className="service-feature-media">
                  <FarmPhoto
                    src={featuredService.image.src}
                    alt={featuredService.image.alt}
                    width={featuredService.image.width}
                    height={featuredService.image.height}
                    fallbackLabel={featuredService.name}
                  />
                  <div className="service-feature-scrim" aria-hidden="true" />
                </div>

                <div className="service-feature-content">
                  <h3 className="display-heading service-feature-name">
                    {featuredService.name}
                  </h3>
                  <p className="service-feature-desc">
                    {featuredService.description}
                  </p>
                  <a
                    href="#cara-pesan"
                    className="btn btn-primary"
                    onClick={() => onSelectTopic(featuredService.inquiryTopic)}
                  >
                    {featuredService.ctaLabel}
                  </a>
                </div>
              </article>
            )}

            <div className="services-secondary-stack">
              {secondaryServices.map((service) => (
                <article key={service.id} className="service-editorial-row">
                  <div className="service-editorial-thumb">
                    <FarmPhoto
                      src={service.image.src}
                      alt={service.image.alt}
                      width={service.image.width}
                      height={service.image.height}
                      aspectRatio="3 / 2"
                      fallbackLabel={service.name}
                    />
                  </div>

                  <div className="service-editorial-copy">
                    <h3 className="display-heading service-editorial-title">
                      {service.name}
                    </h3>
                    <p className="service-editorial-desc">
                      {service.description}
                    </p>
                    <a
                      href="#cara-pesan"
                      className="service-inline-action"
                      onClick={() => onSelectTopic(service.inquiryTopic)}
                    >
                      {service.ctaLabel}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="keunggulan"
        className="advantages-screen"
        aria-labelledby="advantages-heading"
      >
        <div
          ref={advantagesRef}
          className={`container reveal-block ${advantagesVisible ? 'is-visible' : ''}`}
        >
          <h2 id="advantages-heading" className="display-heading advantages-heading">
            {ADVANTAGES_CONTENT.title}
          </h2>
          <div className="advantages-grid">
            {ADVANTAGES_CONTENT.items.map((item) => (
              <div key={item.number} className="advantage-item">
                <span className="advantage-index" aria-hidden="true">
                  {item.number}
                </span>
                <h3 className="advantage-title">{item.title}</h3>
                <p className="advantage-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
