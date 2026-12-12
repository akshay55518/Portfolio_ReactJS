import { profile } from "../data/portfolioData";

function Hero() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="page-shell hero-layout">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            Software engineer / Backend developer
          </p>

          <h1 className="hero-name" id="hero-title">
            AKSHAY <span>E</span>
          </h1>

          <p className="hero-headline">Building systems that solve real problems.</p>
          <p className="hero-description">
            Backend-focused developer working across SaaS platforms, APIs,
            integrations and production systems.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <span aria-hidden="true">↘</span>
            </a>
            <a className="button button-outline" href={profile.resume} download>
              Download resume <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="hero-specialty">
            <span className="hero-specialty-label">Technical specialization</span>
            <p>Node.js / JavaScript / Python / API engineering</p>
          </div>
        </div>

        <div className="hero-visual" data-reveal>
          <figure className="portrait-frame">
            <img
              src={profile.image}
              alt="Portrait of Akshay E"
              width="720"
              height="900"
              fetchPriority="high"
            />
            <figcaption className="portrait-caption">
              <span>{profile.name}</span>
              <span>Backend engineering / 01</span>
            </figcaption>
          </figure>
          <div className="hero-visual-note" aria-hidden="true">
            <span>Systems</span>
            <span>APIs</span>
            <span>Integrations</span>
          </div>
        </div>
      </div>
      <a className="hero-scroll" href="#about">
        <span>Scroll to explore</span>
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

export default Hero;
