import { profile } from "../data/portfolioData";

function Contact() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="page-shell">
        <div className="contact-heading" data-reveal>
          <p className="section-index">07 / Contact</p>
          <h2 id="contact-title">Have a problem worth solving?</h2>
          <p>
            I&apos;m interested in building useful software, solving engineering
            problems and collaborating on meaningful projects.
          </p>
        </div>

        <div className="contact-details" data-reveal>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email} <span aria-hidden="true">↗</span>
          </a>
          <dl className="contact-meta">
            <div>
              <dt>Phone</dt>
              <dd><a href={`tel:${profile.phoneHref}`}>{profile.phone}</a></dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>

          <div className="social-links" aria-label="Social profiles">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>

          <a className="button button-primary contact-resume" href={profile.resume} download>
            Download resume <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
