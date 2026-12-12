import { currentExperience } from "../data/portfolioData";
import {
  pageShellClass,
  sectionClass,
  sectionIndexClass,
  sectionTitleClass,
} from "../styles/tailwindClasses";

function Experience() {
  return (
    <section
      className={`${sectionClass} bg-forest`}
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className={pageShellClass}>
        <div
          className="grid grid-cols-[minmax(150px,0.45fr)_1.1fr_0.75fr] items-end gap-8 max-[760.01px]:grid-cols-[minmax(0,1fr)] max-[760.01px]:gap-6"
          data-reveal
        >
          <p className={`${sectionIndexClass} self-start pt-[0.6rem] max-[760.01px]:pt-0 max-[760.01px]:mb-[-0.8rem]`}>
            03 / Experience
          </p>
          <h2
            className={`${sectionTitleClass} max-w-[12ch] max-[760.01px]:max-w-[14ch]`}
            id="experience-title"
          >
            Backend work, close to the business.
          </h2>
          <p className="m-0 max-w-[36ch] text-[0.95rem] text-secondary">
            Building practical features for real operational workflows, with
            attention to the systems and integrations behind them.
          </p>
        </div>

        <article
          className="experience-entry relative mt-[clamp(2rem,5vw,4rem)] grid grid-cols-[minmax(150px,0.45fr)_1.85fr] gap-8 border-t border-[rgba(245,245,240,0.22)] pt-5 max-[760.01px]:mt-8 max-[760.01px]:grid-cols-[minmax(0,1fr)] max-[760.01px]:gap-6"
          data-reveal
        >
          <div className="relative z-[1] flex items-center gap-[0.7rem] text-secondary">
            <span className="experience-dot relative h-2 w-2 shrink-0 rounded-full bg-crimson" aria-hidden="true" />
            <span className="font-mono text-[0.72rem] leading-[1.4] tracking-[0.09em] uppercase">
              Current role
            </span>
          </div>

          <div className="max-[760.01px]:ml-4">
            <div className="flex items-start justify-between gap-8 max-[760.01px]:flex-col max-[760.01px]:gap-3">
              <div>
                <p className="mb-1 mt-0 text-[0.88rem] font-[650] text-crimson">
                  {currentExperience.company}
                </p>
                <h3 className="m-0 text-[clamp(1.6rem,3vw,2.75rem)] leading-[1.1] font-[520] tracking-[-0.06em] text-text">
                  {currentExperience.role}
                </h3>
              </div>
              <div className="shrink-0 text-right text-[0.8rem] text-secondary max-[760.01px]:flex max-[760.01px]:flex-wrap max-[760.01px]:gap-x-4 max-[760.01px]:gap-y-[0.35rem] max-[760.01px]:text-left">
                <p className="mb-1 mt-0 max-[760.01px]:m-0">{currentExperience.period}</p>
                <p className="mb-1 mt-0 max-[760.01px]:m-0">{currentExperience.location}</p>
              </div>
            </div>

            <ul className="mt-8 mb-0 grid grid-cols-2 gap-x-10 gap-y-[0.85rem] border-t border-[rgba(245,245,240,0.13)] pt-6 pl-0 list-none max-[760.01px]:grid-cols-[minmax(0,1fr)] max-[760.01px]:gap-y-[0.7rem]">
              {currentExperience.responsibilities.map((item) => (
                <li
                  className="relative border-l border-[rgba(245,245,240,0.12)] py-[0.45rem] pr-[0.65rem] pl-4 text-[0.9rem] text-secondary transition-[border-color,color] duration-[180ms] before:absolute before:top-[0.7em] before:left-0 before:h-[5px] before:w-[5px] before:bg-crimson before:content-[''] hover:border-l-crimson hover:text-text"
                  key={item}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Experience;
