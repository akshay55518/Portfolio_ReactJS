export const pageShellClass =
  "mx-auto w-[min(var(--content-width),calc(100%_-_var(--gutter)_*_2))]";

export const sectionBaseClass = "relative scroll-mt-20";

export const sectionClass =
  `${sectionBaseClass} py-[clamp(3.5rem,6vw,6.5rem)]`;

export const sectionIndexClass =
  "m-0 mb-[1.1rem] font-mono text-[0.72rem] leading-[1.4] tracking-[0.09em] text-crimson uppercase";

export const sectionTitleClass =
  "m-0 max-w-[15ch] text-[clamp(2rem,4vw,4rem)] font-[550] leading-[0.99] tracking-[-0.065em]";

export const buttonClass =
  "inline-flex min-h-12 items-center justify-center gap-[1.4rem] border border-transparent px-4 py-[0.78rem] text-[0.82rem] font-[650] transition-[background,color,border-color,transform] duration-[180ms] ease-[var(--ease)] hover:-translate-y-0.5";

export const primaryButtonClass =
  `${buttonClass} bg-crimson text-white hover:bg-crimson`;

export const outlineButtonClass =
  `${buttonClass} border-[rgba(245,245,240,0.35)] text-text hover:border-text hover:bg-[rgba(245,245,240,0.06)]`;
