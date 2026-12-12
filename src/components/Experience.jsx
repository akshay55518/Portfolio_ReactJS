import { currentExperience } from "../data/portfolioData";

function Experience() {
  return (
    <section
      className="section experience-section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="page-shell">
        <div className="experience-intro" data-reveal>
          <p className="section-index">03 / Experience</p>
          <h2 id="experience-title">Backend work, close to the business.</h2>
          <p>
            Building practical features for real operational workflows, with
            attention to the systems and integrations behind them.
          </p>
        </div>

        <article className="experience-entry" data-reveal>
          <div className="experience-entry-index">
            <span className="experience-dot" aria-hidden="true" />
            <span>Current role</span>
          </div>

          <div className="experience-entry-main">
            <div className="experience-title-row">
              <div>
                <p className="experience-company">{currentExperience.company}</p>
                <h3>{currentExperience.role}</h3>
              </div>
              <div className="experience-meta">
                <p>{currentExperience.period}</p>
                <p>{currentExperience.location}</p>
              </div>
            </div>

            <ul className="responsibility-list">
              {currentExperience.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Experience;
