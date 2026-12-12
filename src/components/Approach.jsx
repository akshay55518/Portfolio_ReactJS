import { engineeringPrinciples } from "../data/portfolioData";

function Approach() {
  return (
    <section className="section approach-section" id="approach" aria-labelledby="approach-title">
      <div className="page-shell">
        <div className="approach-intro" data-reveal>
          <p className="section-index">05 / Engineering approach</p>
          <h2 id="approach-title">Understand the work. Then build the system.</h2>
        </div>

        <div className="principle-list">
          {engineeringPrinciples.map((principle) => (
            <article className="principle" data-reveal key={principle.number}>
              <span className="principle-number">{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Approach;
