import { profile } from "../data/portfolioData";
import {
  outlineButtonClass,
  pageShellClass,
  primaryButtonClass,
} from "../styles/tailwindClasses";

function Hero() {
  return (
    <section
      className="relative isolate min-h-[min(850px,calc(100svh-76px))] overflow-hidden bg-forest max-[760.01px]:min-h-0"
      id="home"
      aria-labelledby="hero-title"
    >
      <div className="hero-grid-pattern pointer-events-none absolute inset-0 -z-10 opacity-[0.24]" aria-hidden="true" />
      <div
        className={`${pageShellClass} grid min-h-[min(850px,calc(100svh-76px))] grid-cols-[minmax(0,1.2fr)_minmax(280px,0.72fr)] items-center gap-[clamp(2rem,5vw,5rem)] py-[clamp(2rem,4.5vw,4rem)] max-[980.01px]:gap-8 max-[760.01px]:min-h-0 max-[760.01px]:grid-cols-[minmax(0,1fr)] max-[760.01px]:gap-8 max-[760.01px]:py-[3rem_4rem]`}
      >
        <div className="max-w-[780px]">
          <p className="hero-eyebrow mb-6 flex animate-[rise-in_700ms_var(--ease)_both] items-center gap-[0.7rem] font-mono text-[0.72rem] leading-[1.4] tracking-[0.09em] text-secondary uppercase max-[760.01px]:mb-5 max-[760.01px]:text-[0.65rem]">
            <span className="h-2 w-2 rounded-full bg-crimson" aria-hidden="true" />
            Software engineer / Backend developer
          </p>

          <h1
            className="mb-[clamp(1.2rem,2.5vw,2.5rem)] animate-[rise-in_760ms_var(--ease)_80ms_both] text-[clamp(4rem,8vw,7.5rem)] leading-[0.78] font-[650] tracking-[-0.105em] text-text max-[760.01px]:text-[clamp(3.75rem,13vw,6rem)] max-[420px]:text-[clamp(3.4rem,15vw,4.2rem)]"
            id="hero-title"
          >
            AKSHAY <span className="text-crimson">E</span>
          </h1>

          <p className="m-0 max-w-[13ch] animate-[rise-in_780ms_var(--ease)_170ms_both] text-[clamp(2rem,4vw,4rem)] leading-[0.98] font-[520] tracking-[-0.075em] text-text max-[760.01px]:max-w-[11ch] max-[760.01px]:text-[clamp(2.2rem,8vw,3.5rem)]">
            Building systems that solve real problems.
          </p>
          <p className="mt-4 max-w-[52ch] animate-[rise-in_780ms_var(--ease)_250ms_both] text-[clamp(0.95rem,1.3vw,1.05rem)] text-secondary">
            Backend-focused developer working across SaaS platforms, APIs,
            integrations and production systems.
          </p>

          <div className="mt-8 flex animate-[rise-in_780ms_var(--ease)_330ms_both] flex-wrap gap-3 max-[420px]:flex-col max-[420px]:items-stretch">
            <a
              className={`${primaryButtonClass} max-[420px]:justify-between`}
              href="#work"
            >
              Explore my work <span aria-hidden="true">↘</span>
            </a>
            <a
              className={`${outlineButtonClass} max-[420px]:justify-between`}
              href={profile.resume}
              download
            >
              Download resume <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="mt-[clamp(1.5rem,2.5vw,2.5rem)] flex animate-[rise-in_780ms_var(--ease)_400ms_both] flex-wrap items-baseline gap-[0.6rem_1rem] border-t border-[rgba(245,245,240,0.16)] pt-3">
            <span className="font-mono text-[0.72rem] leading-[1.4] tracking-[0.09em] text-muted uppercase">
              Technical specialization
            </span>
            <p className="m-0 text-[0.86rem] text-text">
              Node.js / JavaScript / Python / API engineering
            </p>
          </div>
        </div>

        <div
          className="hero-visual relative w-[min(100%,380px)] justify-self-end max-[760.01px]:w-[min(78%,350px)] max-[760.01px]:justify-self-start max-[760.01px]:mr-[0.6rem] max-[760.01px]:ml-auto max-[420px]:w-[86%]"
          data-reveal
        >
          <span className="absolute -top-6 right-[0.6rem] z-[1] font-mono text-[0.57rem] tracking-[0.08em] text-muted" aria-hidden="true">
            01 / NODE.JS / APIs / DATA
          </span>
          <figure className="portrait-frame relative isolate m-0 border border-[rgba(245,245,240,0.32)] p-[0.6rem] animate-[portrait-in_900ms_var(--ease)_200ms_both] transition-[border-color,transform] duration-[420ms] ease-[var(--ease)]">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                className="absolute inset-0 h-full w-full object-cover object-[center_35%] grayscale-[15%] contrast-[1.04] transition-[transform,filter] duration-[600ms] ease-[var(--ease)]"
                src={profile.image}
                alt="Portrait of Akshay E"
                width="720"
                height="900"
                fetchPriority="high"
              />
            </div>
            <figcaption className="flex justify-between gap-3 px-[0.1rem] pt-[0.8rem] pb-[0.2rem] font-mono text-[0.62rem] leading-[1.4] tracking-[0.09em] text-secondary uppercase">
              <span className="text-text">{profile.name}</span>
              <span>Backend engineering / 01</span>
            </figcaption>
          </figure>
          <div className="absolute right-[-2.6rem] bottom-[4.8rem] grid gap-[0.3rem] border-l-2 border-crimson bg-charcoal px-4 py-[0.9rem] font-mono text-[0.65rem] tracking-[0.06em] text-secondary uppercase max-[980.01px]:right-[-1rem] max-[760.01px]:right-auto max-[760.01px]:bottom-[4.7rem] max-[760.01px]:left-[-1.25rem]" aria-hidden="true">
            <span>Systems</span>
            <span>APIs</span>
            <span>Integrations</span>
          </div>
        </div>
      </div>
      <a
        className="absolute right-[var(--gutter)] bottom-[1.3rem] inline-flex items-center gap-[0.7rem] text-[0.72rem] text-secondary transition-colors duration-[180ms] hover:text-text max-[760.01px]:right-auto max-[760.01px]:bottom-4 max-[760.01px]:left-[var(--gutter)]"
        href="#about"
      >
        <span>Scroll to explore</span>
        <span className="text-crimson" aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

export default Hero;
