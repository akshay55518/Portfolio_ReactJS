import { aboutCopy, profile } from "../data/portfolioData";

function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="page-shell">
        <div className="section-heading about-heading" data-reveal>
          <p className="section-index">01 / About</p>
          <h2 id="about-title">Engineering useful software, from API to deployment.</h2>
        </div>

        <div className="about-layout">
          <aside className="about-aside" data-reveal>
            <span className="about-aside-label">Working perspective</span>
            <p>
              Understand the workflow.<br />
              Build the system behind it.
            </p>
            <span className="about-aside-rule" aria-hidden="true" />
            <span className="about-aside-meta">Node.js / SaaS / APIs</span>
          </aside>

          <div className="about-copy" data-reveal>
            {aboutCopy.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="about-previous">
              Previous experience includes Python, Django and Django REST Framework.
            </p>
            <div className="about-focus">
              <span>Current focus</span>
              <ul aria-label="Current areas of focus">
                <li>Backend development</li>
                <li>SaaS applications</li>
                <li>API integrations</li>
                <li>Production systems</li>
              </ul>
            </div>
            <a className="text-link" href={`mailto:${profile.email}`}>
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
