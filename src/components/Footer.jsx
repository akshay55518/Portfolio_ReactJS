import { useEffect, useState } from "react";
import { profile } from "../data/portfolioData";
import { pageShellClass } from "../styles/tailwindClasses";

function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return undefined;

    if (!("IntersectionObserver" in window)) {
      const updateVisibility = () => setShowBackToTop(window.scrollY > window.innerHeight);
      window.addEventListener("scroll", updateVisibility, { passive: true });
      updateVisibility();
      return () => window.removeEventListener("scroll", updateVisibility);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setShowBackToTop(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const backToTopVisibilityClass = showBackToTop
    ? "translate-y-0 border-crimson opacity-100 pointer-events-auto visible [transition-delay:0s]"
    : "translate-y-2 border-border opacity-0 pointer-events-none invisible";

  return (
    <>
      <footer className="bg-charcoal py-[1.6rem]">
        <div className={`${pageShellClass} grid grid-cols-[auto_1fr_auto_auto] items-center gap-6 max-[760.01px]:grid-cols-[1fr_auto] max-[760.01px]:gap-x-4 max-[760.01px]:gap-y-[0.8rem]`}>
          <a
            className="text-[0.95rem] font-[650] tracking-[-0.035em] text-text"
            href="#home"
          >
            {profile.name}
            <span className="text-crimson">.</span>
          </a>
          <p className="m-0 text-[0.68rem] text-muted max-[760.01px]:row-start-2">
            Backend development / APIs / systems that work.
          </p>
          <a
            className="text-[0.72rem] text-secondary transition-colors hover:text-text"
            href="#home"
          >
            Back to top{" "}
            <span className="ml-[0.35rem] text-crimson" aria-hidden="true">
              ↑
            </span>
          </a>
          <small className="text-[0.68rem] text-muted max-[760.01px]:col-span-full">
            © {new Date().getFullYear()} {profile.name}
          </small>
        </div>
      </footer>
      <a
        className={`fixed right-[var(--gutter)] bottom-6 z-[45] grid h-11 w-11 place-items-center border bg-charcoal text-text [transition:opacity_180ms_ease,transform_180ms_var(--ease),border-color_180ms_ease,visibility_0s_linear_180ms] hover:bg-forest focus-visible:bg-forest ${backToTopVisibilityClass} max-[420px]:bottom-4`}
        href="#home"
        aria-label="Back to top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
      >
        <span className="text-[1.2rem] text-crimson" aria-hidden="true">
          ↑
        </span>
      </a>
    </>
  );
}

export default Footer;
