import { expertiseGroups } from "../data/portfolioData";
import {
  pageShellClass,
  sectionClass,
  sectionIndexClass,
  sectionTitleClass,
} from "../styles/tailwindClasses";

function Skills() {
  return (
    <section
      className={`${sectionClass} bg-charcoal`}
      id="expertise"
      aria-labelledby="expertise-title"
    >
      <div className={pageShellClass}>
        <div
          className="grid grid-cols-[minmax(0,1.2fr)_minmax(240px,0.8fr)] items-end gap-12 max-[760.01px]:grid-cols-[minmax(0,1fr)] max-[760.01px]:gap-6"
          data-reveal
        >
          <div>
            <p className={`${sectionIndexClass} text-crimson`}>
              02 / Technical expertise
            </p>
            <h2 className={sectionTitleClass} id="expertise-title">
              Tools for building and connecting systems.
            </h2>
          </div>
          <p className="mb-[0.3rem] mt-0 max-w-[43ch] text-[0.98rem] text-secondary">
            A practical toolkit shaped by backend work, integrations and
            production environments. No percentage scores; just the areas I work in.
          </p>
        </div>

        <div className="mt-[clamp(2rem,5vw,4rem)] grid grid-cols-2 border-t border-border max-[760.01px]:grid-cols-[minmax(0,1fr)]">
          {expertiseGroups.map((group, index) => (
            <article
              className={`border-b border-border py-[1.6rem] pr-6 pb-8 max-[760.01px]:py-[1.3rem] max-[760.01px]:px-0 max-[760.01px]:pb-6 ${
                index % 2 === 1
                  ? "border-l border-border pl-6 max-[760.01px]:border-l-0"
                  : "pl-0"
              } ${group.emphasis ? "col-span-full max-[760.01px]:col-span-1" : ""}`}
              data-reveal
              key={group.name}
            >
              <div className="flex items-baseline gap-[0.85rem] border-b border-[rgba(245,245,240,0.1)] pb-3">
                <span className="font-mono text-[0.67rem] text-crimson">
                  0{index + 1}
                </span>
                <h3 className="m-0 text-[0.86rem] font-[650] tracking-[0.015em] text-text uppercase">
                  {group.name}
                </h3>
              </div>
              <ul className="expertise-skills mt-5 mb-0 flex flex-wrap gap-[0.6rem] p-0 list-none">
                {group.skills.map((skill) => (
                  <li
                    className={`flex min-h-[38px] items-center gap-[0.45rem] border border-border px-[0.65rem] py-[0.4rem] text-[0.8rem] text-secondary transition-[background,border-color,color,transform] duration-[180ms] ${
                      skill.featured
                        ? "skill-featured border-crimson text-[1.15rem] font-[650] tracking-[-0.04em] text-text"
                        : ""
                    }`}
                    key={skill.name}
                  >
                    <span>{skill.name}</span>
                    {skill.note && (
                      <small className="text-[0.67rem] text-muted">
                        {skill.note}
                      </small>
                    )}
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
