import { education } from "../data/portfolioData";

function Education() {
  return (
    <section
      className="section education-section"
      id="education"
      aria-labelledby="education-title"
    >
      <div className="page-shell education-layout">
        <div className="education-heading" data-reveal>
          <p className="section-index">06 / Education & learning</p>
          <h2 id="education-title">A foundation beyond software.</h2>
        </div>

        <div className="education-content" data-reveal>
          <article className="degree-entry">
            <p className="education-label">Education</p>
            <h3>{education.degree}</h3>
            <p>{education.institution}</p>
            <p className="degree-year">Graduated {education.graduation}</p>
          </article>

          <div className="training-entry">
            <p className="education-label">Training & certifications</p>
            <ul>
              {education.training.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
