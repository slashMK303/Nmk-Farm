import { ABOUT_CONTENT } from '../data/farmContent';
import { useReveal } from '../hooks/useReveal';

export function AboutSection() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="tentang-kami"
      className="about-section"
      aria-labelledby="about-heading"
    >
      <div ref={ref} className={`container reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="about-manifesto">
          <h2 id="about-heading" className="display-heading about-title">
            {ABOUT_CONTENT.title}
          </h2>
          <p className="about-story">{ABOUT_CONTENT.story}</p>
        </div>

        <div className="about-grid">
          <div className="visi-block">
            <h3 className="display-heading visi-heading">
              {ABOUT_CONTENT.visionTitle}
            </h3>
            <p className="visi-text">{ABOUT_CONTENT.vision}</p>
          </div>

          <div>
            <h3 className="display-heading misi-heading">
              {ABOUT_CONTENT.missionTitle}
            </h3>
            <ol className="misi-list">
              {ABOUT_CONTENT.missions.map((mission, idx) => (
                <li key={mission} className="misi-item">
                  <span className="misi-num" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="misi-copy">{mission}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
