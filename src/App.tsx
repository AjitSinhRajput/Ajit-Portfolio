import { installReveals } from "./reveals";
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
    </>
  );
};

export default App;
