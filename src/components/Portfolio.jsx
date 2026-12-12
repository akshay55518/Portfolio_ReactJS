import { caseStudies } from "../data/portfolioData";
import {
  pageShellClass,
  sectionClass,
  sectionIndexClass,
  sectionTitleClass,
} from "../styles/tailwindClasses";

function Portfolio() {
  return (
    <section
      className={`${sectionClass} bg-charcoal`}
      id="work"
      aria-labelledby="work-title"
    >
      <div className={pageShellClass}>
        <div
          className="grid grid-cols-[minmax(0,1.15fr)_minmax(230px,0.85fr)] items-end gap-12 max-[760.01px]:grid-cols-[minmax(0,1fr)] max-[760.01px]:gap-6"
          data-reveal
        >
          <div>
            <p className={sectionIndexClass}>04 / Selected work</p>
            <h2 className={sectionTitleClass} id="work-title">
              Systems built around real workflows.
            </h2>
          </div>
          <p className="mb-[0.25rem] mt-0 max-w-[42ch] text-secondary">
            Selected production work, presented without internal product or
            client names. Contributions are described at the level of my work.
          </p>
        </div>

        <nav className="mt-8" aria-label="Case study navigation">
          <ol className="my-0 flex flex-wrap gap-x-6 gap-y-1 border-y border-border px-0 py-[0.35rem] list-none">
            {caseStudies.map((project) => (
              <li key={project.id}>
                <a
                  className="inline-flex min-h-[42px] items-center gap-2 text-[0.72rem] text-secondary transition-colors duration-[180ms] hover:text-text focus-visible:text-text"
                  href={`#case-study-${project.id}`}
                >
                  <span className="font-mono text-[0.65rem] text-crimson">
                    {project.number}
                  </span>
                  {project.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-[clamp(2rem,5vw,4rem)] border-t border-border">
          {caseStudies.map((project, index) => (
            <article
            className="case-study group scroll-mt-24 border-b border-border py-[clamp(2rem,4vw,3.5rem)]"
              data-reveal
              id={`case-study-${project.id}`}
              key={project.id}
            >
              <header className="grid grid-cols-[72px_minmax(0,1fr)_minmax(240px,0.7fr)] items-start gap-6 max-[760.01px]:grid-cols-[48px_minmax(0,1fr)] max-[760.01px]:gap-x-4 max-[760.01px]:gap-y-2">
                <span className="text-[clamp(1.6rem,2.7vw,2.5rem)] leading-none font-medium tracking-[-0.08em] text-crimson max-[760.01px]:row-span-2">
                  {project.number}
                </span>
                <div>
                  <p className="mb-3 mt-0 font-mono text-[0.65rem] leading-[1.4] tracking-[0.09em] text-muted uppercase">
                    {project.category}
                  </p>
                  <h3 className="m-0 max-w-[19ch] text-[clamp(1.5rem,3vw,2.75rem)] leading-[1.02] font-[520] tracking-[-0.065em] text-text">
                    {project.title}
                  </h3>
                </div>
                <p className="mt-[0.1rem] mb-0 max-w-[42ch] text-[0.95rem] text-secondary max-[760.01px]:col-start-2 max-[760.01px]:mt-[0.3rem]">
                  {project.summary}
                </p>
              </header>

              <div
                className={`mt-8 ml-[72px] grid gap-[clamp(1.5rem,4vw,4rem)] max-[760.01px]:ml-0 max-[760.01px]:grid-cols-[minmax(0,1fr)] ${
                  index % 2
                    ? "grid-cols-[minmax(260px,0.75fr)_minmax(0,1.25fr)]"
                    : "grid-cols-[minmax(0,1.25fr)_minmax(260px,0.75fr)]"
                }`}
              >
                <details className="group min-w-0">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 border-y border-border text-[0.78rem] text-text marker:hidden [&::-webkit-details-marker]:hidden after:text-[1.15rem] after:leading-none after:text-crimson after:content-['+'] open:after:content-['−']">
                    Project details
                  </summary>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-6 pt-5 max-[760.01px]:grid-cols-[minmax(0,1fr)] max-[760.01px]:gap-y-[1.1rem]">
                    <div className="min-w-0 border-l border-[rgba(245,245,240,0.14)] pl-[0.9rem]">
                      <h4 className="mb-[0.45rem] mt-0 font-mono text-[0.67rem] font-semibold tracking-[0.08em] text-crimson uppercase">
                        Problem
                      </h4>
                      <p className="m-0 text-[0.84rem] leading-[1.65] text-secondary">
                        {project.problem}
                      </p>
                    </div>
                    <div className="min-w-0 border-l border-[rgba(245,245,240,0.14)] pl-[0.9rem]">
                      <h4 className="mb-[0.45rem] mt-0 font-mono text-[0.67rem] font-semibold tracking-[0.08em] text-crimson uppercase">
                        Solution
                      </h4>
                      <p className="m-0 text-[0.84rem] leading-[1.65] text-secondary">
                        {project.solution}
                      </p>
                    </div>
                    <div className="min-w-0 border-l border-[rgba(245,245,240,0.14)] pl-[0.9rem]">
                      <h4 className="mb-[0.45rem] mt-0 font-mono text-[0.67rem] font-semibold tracking-[0.08em] text-crimson uppercase">
                        My contribution
                      </h4>
                      <p className="m-0 text-[0.84rem] leading-[1.65] text-secondary">
                        {project.contribution}
                      </p>
                    </div>
                    <div className="min-w-0 border-l border-[rgba(245,245,240,0.14)] pl-[0.9rem]">
                      <h4 className="mb-[0.45rem] mt-0 font-mono text-[0.67rem] font-semibold tracking-[0.08em] text-crimson uppercase">
                        Implementation
                      </h4>
                      <p className="m-0 text-[0.84rem] leading-[1.65] text-secondary">
                        {project.implementation}
                      </p>
                    </div>
                  </div>
                </details>

                <div
                  className={`workflow-visual min-h-[210px] border border-border bg-forest p-5 ${
                    index % 2 ? "order-[-1] max-[760.01px]:order-0" : ""
                  }`}
                  role="img"
                  aria-label={`${project.title} workflow: ${project.flow.join(", then ")}`}
                >
                  <p className="m-0 font-mono text-[0.61rem] leading-[1.4] tracking-[0.09em] text-muted uppercase">
                    Illustrative workflow
                  </p>
                  <ol className="mt-4 mb-0 grid h-[calc(100%_-_2rem)] grid-flow-col auto-cols-[minmax(0,1fr)] items-center p-0 list-none max-[420px]:grid-flow-row max-[420px]:auto-cols-auto max-[420px]:grid-cols-[minmax(0,1fr)] max-[420px]:gap-[0.55rem]">
                    {project.flow.map((step, stepIndex) => (
                      <li
                        className="workflow-step relative grid min-h-[74px] min-w-0 content-center gap-[0.4rem] border border-border bg-charcoal px-[0.65rem] py-[0.65rem] text-[0.68rem] leading-[1.35] text-text max-[420px]:min-h-[54px] first:ml-0"
                        key={step}
                      >
                        <span className="font-mono text-[0.58rem] text-crimson">
                          0{stepIndex + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-[0.8rem] mb-0 font-mono text-[0.55rem] leading-[1.4] tracking-[0.04em] text-muted uppercase">
                    Conceptual flow based on the described work
                  </p>
                </div>
              </div>

              {project.workstreams ? (
                <div className="mt-8 ml-[72px] grid grid-cols-3 gap-6 border-t border-border pt-6 max-[760.01px]:ml-0 max-[760.01px]:grid-cols-[minmax(0,1fr)]">
                  {project.workstreams.map((workstream) => (
                    <div key={workstream.title}>
                      <h4 className="mb-[0.45rem] mt-0 text-[0.85rem] font-semibold tracking-[-0.02em] text-text">
                        {workstream.title}
                      </h4>
                      <ul className="my-0 grid gap-[0.55rem] p-0 list-none">
                        {workstream.items.map((item) => (
                          <li className="text-[0.75rem] leading-[1.45] text-secondary before:mr-[0.45rem] before:text-crimson before:content-['+']" key={item}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="mt-[1.6rem] mb-0 ml-[72px] flex flex-wrap gap-2 p-0 list-none max-[760.01px]:ml-0" aria-label={`${project.title} features`}>
                  {project.features.map((feature) => (
                    <li className="border border-border px-[0.65rem] py-[0.45rem] text-[0.7rem] text-secondary" key={feature}>
                      {feature}
                    </li>
                  ))}
                </ul>
              )}

              <footer className="mt-[1.8rem] ml-[72px] flex items-start gap-x-6 gap-y-4 border-t border-border pt-[1.1rem] max-[760.01px]:ml-0 max-[760.01px]:flex-col max-[760.01px]:gap-2">
                <span className="w-[115px] shrink-0 pt-[0.3rem] font-mono text-[0.62rem] leading-[1.4] tracking-[0.09em] text-muted uppercase max-[760.01px]:w-auto">
                  {project.stack.length ? "Technology" : "Implementation focus"}
                </span>
                <div className="flex flex-wrap gap-[0.45rem]">
                  {project.stack.length ? (
                    project.stack.map((technology) => (
                      <span className="border border-border px-[0.65rem] py-1 text-[0.7rem] text-secondary" key={technology}>
                        {technology}
                      </span>
                    ))
                  ) : (
                    <span className="border border-border px-[0.65rem] py-1 text-[0.7rem] text-secondary">
                      Technology stack not specified in the supplied details
                    </span>
                  )}
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
