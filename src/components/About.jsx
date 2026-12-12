import { aboutCopy, profile } from "../data/portfolioData";
import {
  pageShellClass,
  sectionClass,
  sectionIndexClass,
  sectionTitleClass,
} from "../styles/tailwindClasses";

function About() {
  return (
    <section
      className={`${sectionClass} bg-charcoal`}
      id="about"
      aria-labelledby="about-title"
    >
      <div className={pageShellClass}>
        <div
          className="grid grid-cols-[minmax(150px,0.45fr)_1.55fr] items-start gap-8 max-[760.01px]:grid-cols-[minmax(0,1fr)] max-[760.01px]:gap-6"
          data-reveal
        >
          <p className={`${sectionIndexClass} pt-[0.6rem] max-[760.01px]:pt-0 max-[760.01px]:mb-[-0.8rem]`}>
            01 / About
          </p>
          <h2 className={`${sectionTitleClass} max-w-[17ch]`} id="about-title">
            Engineering useful software, from API to deployment.
          </h2>
        </div>

        <div className="mt-[clamp(2rem,5vw,4rem)] grid grid-cols-[minmax(180px,0.45fr)_1.55fr] gap-8 max-[760.01px]:mt-8 max-[760.01px]:grid-cols-[minmax(0,1fr)] max-[760.01px]:gap-6">
          <aside className="self-start pt-[0.4rem] max-[760.01px]:grid max-[760.01px]:grid-cols-[1fr_auto] max-[760.01px]:items-center max-[760.01px]:gap-[0.3rem_1rem]" data-reveal>
            <span className="font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase">
              Working perspective
            </span>
            <p className="my-4 text-[clamp(1.2rem,2vw,1.7rem)] leading-[1.2] tracking-[-0.045em] text-text max-[760.01px]:row-start-2 max-[760.01px]:mt-[0.3rem] max-[760.01px]:mb-0 max-[760.01px]:text-[1.1rem]">
              Understand the workflow.<br />
              Build the system behind it.
            </p>
            <span className="my-6 block h-0.5 w-12 bg-crimson max-[760.01px]:hidden" aria-hidden="true" />
            <span className="col-start-2 row-span-2 row-start-1 self-center text-right font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase">
              Node.js / SaaS / APIs
            </span>
          </aside>

          <div className="max-w-[760px]" data-reveal>
            {aboutCopy.map((paragraph) => (
              <p
                className="mb-4 mt-0 text-[clamp(1rem,1.5vw,1.2rem)] leading-[1.6] text-secondary"
                key={paragraph}
              >
                {paragraph}
              </p>
            ))}
            <p className="mt-[1.8rem] mb-[1.15rem] text-[0.92rem] text-text">
              Previous experience includes Python, Django and Django REST Framework.
            </p>
            <div className="mt-[2.4rem] flex items-start gap-x-8 gap-y-4 border-y border-border py-[1.2rem] max-[760.01px]:flex-col max-[760.01px]:gap-3">
              <span className="shrink-0 pt-[0.1rem] font-mono text-[0.68rem] tracking-[0.08em] text-muted uppercase">
                Current focus
              </span>
              <ul className="m-0 flex flex-wrap gap-x-[1.2rem] gap-y-2 p-0 list-none" aria-label="Current areas of focus">
                <li className="text-[0.85rem] text-text">Backend development</li>
                <li className="text-[0.85rem] text-text">SaaS applications</li>
                <li className="text-[0.85rem] text-text">API integrations</li>
                <li className="text-[0.85rem] text-text">Production systems</li>
              </ul>
            </div>
            <a
              className="group mt-6 inline-flex items-center gap-[0.6rem] text-[0.85rem] font-semibold"
              href={`mailto:${profile.email}`}
            >
              Start a conversation
              <span className="text-crimson transition-transform duration-[180ms] ease-[var(--ease)] group-hover:translate-x-[3px] group-hover:-translate-y-[3px]" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
