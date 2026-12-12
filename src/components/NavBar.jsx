import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [isScrolled, setIsScrolled] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    let frameId = 0;

    const updateScrollState = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          scrollableHeight > 0
            ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
            : 0;

        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress})`;
        }
        setIsScrolled(window.scrollY > 12);
        frameId = 0;
      });
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section"));
    if (!("IntersectionObserver" in window) || sections.length === 0) return undefined;

    const linkTargets = links.map(({ href }) => ({
      href,
      element: document.querySelector(href),
    }));

    const observer = new IntersectionObserver(
      (entries) => {
        const [currentSection] = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top);

        if (!currentSection) return;

        let nextHref = links[0].href;
        linkTargets.forEach(({ href, element }) => {
          if (
            element &&
            (element === currentSection.target ||
              element.compareDocumentPosition(currentSection.target) &
                Node.DOCUMENT_POSITION_FOLLOWING)
          ) {
            nextHref = href;
          }
        });

        setActiveHref((currentHref) =>
          currentHref === nextHref ? currentHref : nextHref
        );
      },
      { rootMargin: "-90px 0px -70% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const headerStateClass = isScrolled
    ? "border-b-[rgba(245,245,240,0.16)] bg-[rgba(23,23,23,0.9)] shadow-[0_8px_24px_rgba(0,0,0,0.16)] backdrop-blur-[12px]"
    : "border-b-[rgba(245,245,240,0.1)] bg-charcoal";
  const menuVisibilityClass = menuOpen
    ? "max-[760.01px]:visible max-[760.01px]:translate-y-0 max-[760.01px]:opacity-100 max-[760.01px]:pointer-events-auto max-[760.01px]:[transition:opacity_180ms_ease,transform_180ms_var(--ease),visibility_0s_linear_0s] max-[760.01px]:flex-col max-[760.01px]:gap-0"
    : "max-[760.01px]:invisible max-[760.01px]:-translate-y-[0.45rem] max-[760.01px]:opacity-0 max-[760.01px]:pointer-events-none max-[760.01px]:[transition:opacity_180ms_ease,transform_180ms_var(--ease),visibility_0s_linear_180ms]";

  return (
    <>
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[2px] bg-[rgba(163,28,24,0.16)]"
        aria-hidden="true"
      >
        <span
          className="block h-full w-full origin-left scale-x-0 bg-crimson transition-transform duration-100 ease-linear"
          ref={progressRef}
        />
      </div>
      <header
        className={`sticky top-0 z-50 border-b transition-[background,border-color,backdrop-filter,box-shadow] duration-[180ms] hover:border-b-[rgba(245,245,240,0.18)] hover:bg-[rgba(23,23,23,0.82)] hover:backdrop-blur-[14px] focus-within:border-b-[rgba(245,245,240,0.18)] focus-within:bg-[rgba(23,23,23,0.82)] focus-within:backdrop-blur-[14px] ${headerStateClass}`}
      >
        <div
          className="mx-auto flex min-h-[76px] w-[min(1440px,calc(100%_-_var(--gutter)_*_2))] items-center justify-between gap-8 max-[980.01px]:gap-4 max-[760.01px]:relative max-[760.01px]:min-h-[68px]"
        >
          <a
            className="inline-flex shrink-0 items-center gap-[0.7rem]"
            href="#home"
            onClick={closeMenu}
            aria-label="Akshay E, home"
          >
            <span
              className="grid aspect-square w-[34px] place-items-center border border-crimson text-[0.72rem] font-bold tracking-[-0.04em] text-text"
              aria-hidden="true"
            >
              AE
            </span>
            <span className="text-[0.95rem] font-[650] tracking-[-0.035em]">
              Akshay E<span className="text-crimson">.</span>
            </span>
          </a>

          <nav
            className={`flex items-center gap-[clamp(1rem,2.2vw,2rem)] max-[980.01px]:gap-[0.9rem] max-[760.01px]:absolute max-[760.01px]:top-[calc(100%+1px)] max-[760.01px]:right-0 max-[760.01px]:left-0 max-[760.01px]:w-full max-[760.01px]:min-w-0 max-[760.01px]:flex-col max-[760.01px]:items-stretch max-[760.01px]:gap-0 max-[760.01px]:border max-[760.01px]:border-border max-[760.01px]:bg-charcoal max-[760.01px]:py-[0.6rem] max-[760.01px]:px-4 ${menuVisibilityClass}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            {links.map((link, index) => (
              <a
                className={`relative inline-flex items-baseline gap-[0.4rem] rounded-[3px] border border-transparent px-[0.55rem] py-[0.4rem] text-[0.8rem] text-secondary transition-[color,background,border-color,box-shadow,transform] duration-[180ms] hover:-translate-y-px hover:border-[rgba(245,245,240,0.24)] hover:bg-[rgba(245,245,240,0.11)] hover:text-text hover:backdrop-blur-[10px] hover:shadow-[inset_0_1px_0_rgba(245,245,240,0.08)] focus-visible:-translate-y-px focus-visible:border-[rgba(245,245,240,0.24)] focus-visible:bg-[rgba(245,245,240,0.11)] focus-visible:text-text focus-visible:backdrop-blur-[10px] focus-visible:shadow-[inset_0_1px_0_rgba(245,245,240,0.08)] max-[980.01px]:text-[0.73rem] max-[760.01px]:border-b-[rgba(245,245,240,0.08)] max-[760.01px]:px-[0.2rem] max-[760.01px]:py-[0.8rem] max-[760.01px]:text-[0.9rem] max-[760.01px]:last:border-b-0 after:absolute after:right-[0.55rem] after:bottom-0 after:left-[0.55rem] after:h-px after:origin-left after:scale-x-0 after:bg-crimson after:content-[''] after:transition-transform after:duration-[220ms] after:ease-[var(--ease)] hover:after:scale-x-100 focus-visible:after:scale-x-100 ${
                  activeHref === link.href
                    ? "text-text after:scale-x-100"
                    : ""
                }`}
                href={link.href}
                key={link.href}
                aria-current={activeHref === link.href ? "location" : undefined}
                onClick={closeMenu}
              >
                <span className="font-mono text-[0.57rem] leading-[1.4] tracking-[0.09em] text-muted max-[980.01px]:hidden max-[760.01px]:inline">
                  0{index + 1}
                </span>
                {link.label}
              </a>
            ))}
          </nav>

          <a
            className="ml-auto inline-flex shrink-0 items-center gap-[0.65rem] rounded-[3px] border border-border px-[0.9rem] py-[0.65rem] text-[0.8rem] text-text transition-[border-color,background] duration-[180ms] hover:border-[rgba(245,245,240,0.26)] hover:bg-[rgba(245,245,240,0.1)] hover:backdrop-blur-[10px] hover:shadow-[inset_0_1px_0_rgba(245,245,240,0.08)] max-[760.01px]:px-[0.7rem] max-[760.01px]:py-[0.55rem] max-[760.01px]:text-[0.7rem] max-[420px]:hidden"
            href="#contact"
            onClick={closeMenu}
          >
            Get in touch <span className="text-crimson" aria-hidden="true">↗</span>
          </a>

          <button
            className="hidden h-[42px] w-[42px] items-center justify-center border border-border bg-transparent text-[1.4rem] leading-none max-[760.01px]:inline-flex"
            type="button"
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
      </header>
    </>
  );
}

export default NavBar;
