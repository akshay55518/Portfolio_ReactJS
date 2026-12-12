import { useEffect, useState } from "react";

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

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Akshay E, home">
          <span className="brand-monogram" aria-hidden="true">AE</span>
          <span className="brand-name">Akshay E<span className="brand-period">.</span></span>
        </a>

        <nav
          className={`site-nav ${menuOpen ? "flex is-open" : "flex max-[760.01px]:hidden"}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {links.map((link, index) => (
            <a
              className="nav-link"
              href={link.href}
              key={link.href}
              onClick={closeMenu}
            >
              <span className="nav-link-index">0{index + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="#contact" onClick={closeMenu}>
          Get in touch <span aria-hidden="true">↗</span>
        </a>

        <button
          className="menu-toggle"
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
  );
}

export default NavBar;
