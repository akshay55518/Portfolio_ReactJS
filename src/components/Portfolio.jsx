import { caseStudies } from "../data/portfolioData";

function Portfolio() {
  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="page-shell">
        <div className="work-intro" data-reveal>
          <div>
            <p className="section-index">04 / Selected work</p>
            <h2 id="work-title">Systems built around real workflows.</h2>
          </div>
          <p>
            Selected production work, presented without internal product or
            client names. Contributions are described at the level of my work.
          </p>
        </div>

        <div className="case-study-list">
          {caseStudies.map((project, index) => (
            <article
              className={`case-study${index % 2 ? " case-study-reverse" : ""}`}
              data-reveal
              key={project.id}
            >
              <header className="case-heading">
                <span className="case-number">{project.number}</span>
                <div>
                  <p className="case-category">{project.category}</p>
                  <h3>{project.title}</h3>
                </div>
                <p className="case-summary">{project.summary}</p>
              </header>

              <div className="case-main">
                <div className="case-details">
                  <div className="case-detail-grid">
                    <div className="case-detail">
                      <h4>Problem</h4>
                      <p>{project.problem}</p>
                    </div>
                    <div className="case-detail">
                      <h4>Solution</h4>
                      <p>{project.solution}</p>
                    </div>
                    <div className="case-detail">
                      <h4>My contribution</h4>
                      <p>{project.contribution}</p>
                    </div>
                    <div className="case-detail">
                      <h4>Implementation</h4>
                      <p>{project.implementation}</p>
                    </div>
                  </div>
                </div>

                <div
                  className="workflow-visual"
                  role="img"
                  aria-label={`${project.title} workflow: ${project.flow.join(", then ")}`}
                >
                  <p className="visual-label">Illustrative workflow</p>
                  <ol className="workflow-steps">
                    {project.flow.map((step, stepIndex) => (
                      <li className="workflow-step" key={step}>
                        <span className="workflow-step-index">0{stepIndex + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="visual-footnote">
                    Conceptual flow based on the described work
                  </p>
                </div>
              </div>

              {project.workstreams ? (
                <div className="workstream-grid">
                  {project.workstreams.map((workstream) => (
                    <div className="workstream" key={workstream.title}>
                      <h4>{workstream.title}</h4>
                      <ul>
                        {workstream.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="feature-list" aria-label={`${project.title} features`}>
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              )}

              <footer className="case-stack-row">
                <span className="case-stack-label">
                  {project.stack.length ? "Technology" : "Implementation focus"}
                </span>
                <div className="case-stack">
                  {project.stack.length ? (
                    project.stack.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))
                  ) : (
                    <span>
                      Technology stack not specified in the supplied details
                    </span>
                  )}
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
