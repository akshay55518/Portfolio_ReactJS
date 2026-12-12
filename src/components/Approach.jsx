import { engineeringPrinciples } from "../data/portfolioData";
import {
  pageShellClass,
  sectionClass,
  sectionIndexClass,
  sectionTitleClass,
} from "../styles/tailwindClasses";

function Approach() {
  return (
    <section
      className={`${sectionClass} bg-charcoal`}
      id="approach"
      aria-labelledby="approach-title"
    >
      <div className={pageShellClass}>
        <div
          className="grid grid-cols-[minmax(150px,0.45fr)_1.55fr] gap-8 max-[760.01px]:grid-cols-[minmax(0,1fr)] max-[760.01px]:gap-6"
          data-reveal
        >
          <p className={`${sectionIndexClass} pt-[0.6rem] text-crimson max-[760.01px]:pt-0 max-[760.01px]:mb-[-0.8rem]`}>
            05 / Engineering approach
          </p>
          <h2
            className={`${sectionTitleClass} max-w-[16ch]`}
            id="approach-title"
          >
            Understand the work. Then build the system.
          </h2>
        </div>

        <div className="mt-[clamp(2rem,5vw,4rem)] grid grid-cols-4 border-t border-border max-[980px]:grid-cols-2 max-[760.01px]:grid-cols-[minmax(0,1fr)]">
          {engineeringPrinciples.map((principle, index) => (
            <article
              className={`min-h-[220px] border-b border-border py-5 pr-4 pb-6 ${
                index > 0
                  ? "border-l border-border pl-4"
                  : "pl-0"
              } ${
                index === 2
                  ? "max-[980px]:border-l-0 max-[980px]:pl-0"
                  : ""
              } max-[760.01px]:min-h-0 max-[760.01px]:border-l-0 max-[760.01px]:px-0 max-[760.01px]:py-5 max-[760.01px]:pb-[1.4rem]`}
              data-reveal
              key={principle.number}
            >
              <span className="font-mono text-[0.7rem] text-crimson">
                {principle.number}
              </span>
              <h3 className="mt-10 mb-[0.65rem] text-[clamp(1.05rem,1.6vw,1.45rem)] font-semibold tracking-[-0.04em] text-text max-[760.01px]:mt-5">
                {principle.title}
              </h3>
              <p className="m-0 max-w-[30ch] text-[0.82rem] leading-[1.55] text-secondary">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Approach;
