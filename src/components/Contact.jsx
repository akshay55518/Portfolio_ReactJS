import { useState } from "react";
import { profile } from "../data/portfolioData";
import {
  pageShellClass,
  primaryButtonClass,
  sectionBaseClass,
  sectionIndexClass,
} from "../styles/tailwindClasses";

function Contact() {
  const [copyState, setCopyState] = useState("idle");

  const copyEmail = async () => {
    if (!navigator.clipboard?.writeText) {
      setCopyState("unavailable");
      return;
    }

    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  return (
    <section
      className={`${sectionBaseClass} bg-forest py-[clamp(3rem,5.5vw,5.5rem)]`}
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className={pageShellClass}>
        <div className="mx-auto max-w-[850px] text-center" data-reveal>
          <p className={sectionIndexClass}>07 / Contact</p>
          <h2
            className="mx-auto my-0 max-w-[12ch] text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.98] font-[520] tracking-[-0.065em] text-text"
            id="contact-title"
          >
            Have a problem worth solving?
          </h2>
          <p className="mx-auto mt-[1.3rem] mb-0 max-w-[49ch] text-base text-secondary">
            I&apos;m interested in building useful software, solving engineering
            problems and collaborating on meaningful projects.
          </p>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4rem)] flex flex-col items-center text-center" data-reveal>
          <div className="mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <a
              className="group inline-flex max-w-full items-center gap-4 [overflow-wrap:anywhere] border-b border-[rgba(245,245,240,0.35)] pb-[0.6rem] text-[clamp(1.25rem,2.7vw,2.4rem)] tracking-[-0.055em] text-text transition-colors duration-[180ms] hover:border-crimson"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
              <span className="text-[0.75em] text-crimson" aria-hidden="true">
                ↗
              </span>
            </a>
            <button
              className="inline-flex min-h-10 min-w-[5.8rem] items-center justify-center border border-border bg-transparent px-[0.7rem] py-[0.45rem] text-[0.7rem] text-secondary transition-[background,border-color,color] duration-[180ms] hover:border-crimson hover:bg-[rgba(245,245,240,0.05)] hover:text-text focus-visible:border-crimson focus-visible:bg-[rgba(245,245,240,0.05)] focus-visible:text-text"
              type="button"
              aria-label={copyState === "copied" ? "Email address copied" : "Copy email address"}
              onClick={copyEmail}
            >
              {copyState === "copied" ? "Copied" : "Copy email"}
            </button>
          </div>
          <p className="mt-2 mb-0 min-h-[1.4em] text-[0.7rem] text-secondary" role="status">
            {copyState === "copied" && "Email address copied to clipboard."}
            {copyState === "failed" && "Copy failed. Select the email address to copy it manually."}
            {copyState === "unavailable" && "Clipboard access is unavailable in this browser."}
          </p>
          <dl className="my-10 grid w-full max-w-[540px] grid-cols-2 gap-8 max-[760.01px]:grid-cols-[minmax(0,1fr)] max-[760.01px]:gap-6">
            <div className="grid gap-[0.3rem]">
              <dt className="font-mono text-[0.65rem] tracking-[0.08em] text-muted uppercase">
                Phone
              </dt>
              <dd className="m-0 text-[0.86rem] text-text">
                <a className="transition-colors hover:text-secondary" href={`tel:${profile.phoneHref}`}>
                  {profile.phone}
                </a>
              </dd>
            </div>
            <div className="grid gap-[0.3rem]">
              <dt className="font-mono text-[0.65rem] tracking-[0.08em] text-muted uppercase">
                Location
              </dt>
              <dd className="m-0 text-[0.86rem] text-text">
                {profile.location}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap justify-center gap-8" aria-label="Social profiles">
            <a
              className="inline-flex items-center gap-[0.45rem] text-[0.82rem] text-text transition-[color,transform] duration-[180ms] hover:-translate-y-px hover:underline hover:decoration-crimson hover:underline-offset-4 focus-visible:-translate-y-px focus-visible:underline focus-visible:decoration-crimson focus-visible:underline-offset-4"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span className="text-crimson" aria-hidden="true">↗</span>
            </a>
            <a
              className="inline-flex items-center gap-[0.45rem] text-[0.82rem] text-text transition-[color,transform] duration-[180ms] hover:-translate-y-px hover:underline hover:decoration-crimson hover:underline-offset-4 focus-visible:-translate-y-px focus-visible:underline focus-visible:decoration-crimson focus-visible:underline-offset-4"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <span className="text-crimson" aria-hidden="true">↗</span>
            </a>
          </div>

          <a
            className={`${primaryButtonClass} mx-auto mt-10`}
            href={profile.resume}
            download
          >
            Download resume <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
