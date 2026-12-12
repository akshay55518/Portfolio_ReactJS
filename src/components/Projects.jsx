import { personalProjects } from "../data/portfolioData";

function Projects() {
  return (
    <section className="section personal-projects-section" aria-labelledby="personal-title">
      <div className="page-shell">
        <div className="personal-projects-intro" data-reveal>
          <p className="section-index">A few earlier builds</p>
          <h2 id="personal-title">Personal projects & practice.</h2>
          <p>
            Smaller applications from earlier learning and hands-on practice;
            kept distinct from professional production work.
          </p>
        </div>

        <div className="personal-project-list">
          {personalProjects.map((project) => (
            <article className="personal-project" data-reveal key={project.number}>
              <span className="personal-project-number">{project.number}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="personal-project-stack" aria-label="Technologies">
                {project.stack.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
