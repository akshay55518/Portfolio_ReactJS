import { education } from "../data/portfolioData";
import {
  pageShellClass,
  sectionClass,
  sectionIndexClass,
} from "../styles/tailwindClasses";

function Education() {
  return (
    <section
      className={`${sectionClass} bg-charcoal`}
      id="education"
      aria-labelledby="education-title"
    >
      <div className={`${pageShellClass} grid grid-cols-[minmax(180px,0.7fr)_1.3fr] gap-12 max-[760.01px]:grid-cols-[minmax(0,1fr)] max-[760.01px]:gap-6`}>
        <div data-reveal>
          <p className={sectionIndexClass}>06 / Education & learning</p>
          <h2
            className="m-0 max-w-[10ch] text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.05] font-[520] tracking-[-0.06em] text-text"
            id="education-title"
          >
            A foundation beyond software.
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-8 max-[760.01px]:grid-cols-[minmax(0,1fr)]" data-reveal>
          <article className="border-t border-border pt-4">
            <p className="mb-5 mt-0 font-mono text-[0.65rem] leading-[1.4] tracking-[0.09em] text-crimson uppercase">
              Education
            </p>
            <h3 className="m-0 text-[1.1rem] font-semibold tracking-[-0.025em] text-text">
              {education.degree}
            </h3>
            <p className="mt-[0.45rem] mb-0 text-[0.82rem] text-secondary">
              {education.institution}
            </p>
            <p className="mt-[0.45rem] mb-0 text-[0.82rem] text-text">
              Graduated {education.graduation}
            </p>
          </article>

          <div className="border-t border-border pt-4">
            <p className="mb-5 mt-0 font-mono text-[0.65rem] leading-[1.4] tracking-[0.09em] text-crimson uppercase">
              Training & certifications
            </p>
            <ul className="my-0 grid gap-[0.65rem] p-0 list-none">
              {education.training.map((item) => (
                <li
                  className="border-b border-[rgba(245,245,240,0.09)] pb-[0.65rem] text-[0.8rem] text-secondary"
                  key={item}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
