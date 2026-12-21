import { useEffect } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Services from "./components/Services";
import Portfolio, { CaseStudy } from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import { projects } from "./projects";
const App = ({ slug = "" }: { slug?: string }) => {
  const index = projects.findIndex((project) => project.slug === slug);
  useEffect(() => {
    // Native scroll timelines handle both directions. Older browsers reveal on entry.
    if (
      CSS.supports("animation-timeline: view()") ||
      !("IntersectionObserver" in window)
    )
      return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            !entry.isIntersecting ||
            motion.matches ||
            entry.target.matches(":focus-within") ||
            entry.boundingClientRect.top < 0
          )
            continue;
          entry.target.animate(
            [
              { opacity: 0, transform: "translateY(32px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 550, easing: "cubic-bezier(.2,.8,.2,1)" },
          );
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08 },
    );
    document
      .querySelectorAll(
        ".feature, .timeline-item, .workflow, .skill-grid article, .chapter, .proof-card, .contact-panel, .footer-main",
      )
      .forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header detail={index >= 0} />
      <main id="content">
        {index >= 0 ? (
          <CaseStudy index={index} />
        ) : (
          <>
            {" "}
            <Home />
            <Portfolio />
            <Experience />
            <Services />
            <About />
          </>
        )}
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
