import { expertiseGroups } from "../data/portfolioData";

function Skills() {
  return (
    <section
      className="section expertise-section"
      id="expertise"
      aria-labelledby="expertise-title"
    >
      <div className="page-shell">
        <div className="expertise-intro" data-reveal>
          <div>
            <p className="section-index">02 / Technical expertise</p>
            <h2 id="expertise-title">Tools for building and connecting systems.</h2>
          </div>
          <p className="expertise-note">
            A practical toolkit shaped by backend work, integrations and
            production environments. No percentage scores; just the areas I work in.
          </p>
        </div>

        <div className="expertise-list">
          {expertiseGroups.map((group, index) => (
            <article
              className={`expertise-group${group.emphasis ? " expertise-group-primary" : ""}`}
              data-reveal
              key={group.name}
            >
              <div className="expertise-group-heading">
                <span className="expertise-group-index">0{index + 1}</span>
                <h3>{group.name}</h3>
              </div>
              <ul className="expertise-skills">
                {group.skills.map((skill) => (
                  <li
                    className={skill.featured ? "skill-featured" : ""}
                    key={skill.name}
                  >
                    <span>{skill.name}</span>
                    {skill.note && <small>{skill.note}</small>}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
