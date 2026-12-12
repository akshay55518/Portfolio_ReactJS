import { personalProjects } from "../data/portfolioData";
import {
  pageShellClass,
  sectionClass,
  sectionIndexClass,
} from "../styles/tailwindClasses";

function Projects() {
  return (
    <section
      className={`${sectionClass} bg-charcoal pt-4`}
      aria-labelledby="personal-title"
    >
      <div className={pageShellClass}>
        <div
          className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-end gap-8 max-[760.01px]:grid-cols-[minmax(0,1fr)] max-[760.01px]:gap-4"
          data-reveal
        >
          <p className={`${sectionIndexClass} col-span-full mb-[-1.5rem] max-[760.01px]:mb-0`}>
            A few earlier builds
          </p>
          <h2
            className="m-0 max-w-[14ch] text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.05] font-[520] tracking-[-0.06em] text-text"
            id="personal-title"
          >
            Personal projects & practice.
          </h2>
          <p className="m-0 max-w-[48ch] text-[0.9rem] text-secondary">
            Smaller applications from earlier learning and hands-on practice;
            kept distinct from professional production work.
          </p>
        </div>

        <div className="mt-8 border-t border-border">
          {personalProjects.map((project) => (
            <article
              className="grid grid-cols-[60px_minmax(170px,0.85fr)_minmax(200px,1.2fr)_minmax(170px,1fr)] items-baseline gap-4 border-b border-border py-5 max-[980px]:grid-cols-[48px_minmax(150px,0.8fr)_minmax(180px,1.2fr)] max-[760.01px]:grid-cols-[42px_minmax(0,1fr)] max-[760.01px]:gap-x-[0.8rem] max-[760.01px]:gap-y-[0.45rem]"
              data-reveal
              key={project.number}
            >
              <span className="font-mono text-[0.68rem] text-crimson max-[760.01px]:row-span-3">
                {project.number}
              </span>
              <h3 className="m-0 text-[0.96rem] font-semibold tracking-[-0.025em] text-text max-[760.01px]:col-start-2">
                {project.title}
              </h3>
              <p className="m-0 text-[0.78rem] text-secondary max-[760.01px]:col-start-2">
                {project.description}
              </p>
              <ul
                className="m-0 flex flex-wrap justify-end gap-x-[0.6rem] gap-y-[0.35rem] p-0 list-none max-[980px]:col-start-2 max-[980px]:col-end-[-1] max-[980px]:justify-start max-[760.01px]:col-start-2 max-[760.01px]:pt-[0.15rem]"
                aria-label="Technologies"
              >
                {project.stack.map((technology) => (
                  <li
                    className="font-mono text-[0.62rem] text-muted"
                    key={technology}
                  >
                    {technology}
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

export default Projects;
