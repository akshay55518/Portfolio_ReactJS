import { useEffect } from "react";
import About from "./components/About";
import Approach from "./components/Approach";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import Portfolio from "./components/Portfolio";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

function App() {
  useEffect(() => {
    const revealItems = document.querySelectorAll("[data-reveal]");
    const showAll = () => revealItems.forEach((item) => item.classList.add("is-visible"));

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      showAll();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a
        className="fixed top-3 left-3 z-[100] -translate-y-[160%] bg-text px-4 py-3 text-charcoal focus:translate-y-0"
        href="#main-content"
      >
        Skip to content
      </a>
      <NavBar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Portfolio />
        <Projects />
        <Approach />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
