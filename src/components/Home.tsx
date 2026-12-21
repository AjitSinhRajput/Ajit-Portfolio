import { assetPath } from "../utils/assets";
import Sculpture from "./Sculpture";

export default function Home() {
  return (
    <section id="home" className="home">
      <div className="intro">
        <p className="location">
          <span />
          London, Ontario · Canada
        </p>
        <h1>
          Ajitsinh
          <br />
          <span>Rajput.</span>
        </h1>
        <p className="role">Full-Stack Software Engineer</p>
        <p className="lead">
          I build healthcare and enterprise software. I take products from the
          first conversation with users through architecture, launch and
          production support.
        </p>
        <div className="actions">
          <a className="btn" href="#portfolio">
            Explore work <span aria-hidden="true">↓</span>
          </a>
          <a
            className="resume"
            href={assetPath("AjitResume.pdf")}
            download="Ajitsinh_Rajput_Software_Engineer_Resume.pdf"
          >
            Résumé{" "}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5" />
            </svg>
          </a>
        </div>
      </div>
      <Sculpture />
      <div className="hero-foot">
        <span>
          Currently at <b>Evolvic</b>
        </span>
        <a href="https://github.com/AjitSinhRajput">
          GitHub
          <svg
            width="13"
            height="13"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M3 13 13 3M4 3h9v9" />
          </svg>
        </a>
        <a href="https://www.linkedin.com/in/ajitsinh-rajput-7961b5233/">
          LinkedIn
          <svg
            width="13"
            height="13"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M3 13 13 3M4 3h9v9" />
          </svg>
        </a>
      </div>
    </section>
  );
}
