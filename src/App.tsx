import { installReveals } from "./reveals";
import { useEffect, useState } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Services from "./components/Services";
import Portfolio, { CaseStudy } from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import { projects } from "./projects";
function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const position = () => Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight);
    let previous = position();
    let peak = previous;
    const onScroll = () => {
      const y = position();
      if (y <= 200 || y > previous) {
        peak = y;
        setVisible(false);
      } else if (peak - y >= 16) {
        setVisible(true);
      }
      previous = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;
  return (
    <button
      type="button"
      className="back-to-top"
      aria-label="Back to top"
      onClick={() => {
        document.querySelector<HTMLElement>(".header .logo")?.focus({ preventScroll: true });
        window.scrollTo({ top: 0 });
      }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20V4m-7 7 7-7 7 7" />
      </svg>
    </button>
  );
}

const App = ({ slug = "" }: { slug?: string }) => {
  const index = projects.findIndex((project) => project.slug === slug);
  useEffect(installReveals, []);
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
      <BackToTop />
    </>
  );
};

export default App;
