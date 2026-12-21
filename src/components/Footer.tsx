import { assetPath } from "../utils/assets";
import { projects } from "../projects";

export default function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div className="identity">
          <a href={assetPath("#home")}>
            Ajitsinh Rajput<span>.</span>
          </a>
          <p>
            Full-Stack Software Engineer
            <br />
            London, Ontario, Canada
          </p>
        </div>
        <nav aria-label="Featured work">
          <strong>Selected work</strong>
          {projects.map((p) => (
            <a key={p.slug} href={assetPath("work/" + p.slug + "/")}>
              {p.title}
            </a>
          ))}
        </nav>
        <nav aria-label="Professional profile">
          <strong>Profile</strong>
          <a href={assetPath("#experience")}>Experience</a>
          <a href={assetPath("#services")}>Skills</a>
          <a
            href={assetPath("AjitResume.pdf")}
            download="Ajitsinh_Rajput_Software_Engineer_Resume.pdf"
          >
            Download résumé
          </a>
        </nav>
        <nav aria-label="Social and contact links">
          <strong>Connect</strong>
          <a href="https://www.linkedin.com/in/ajitsinh-rajput-7961b5233/">
            LinkedIn
          </a>
          <a href="https://github.com/AjitSinhRajput">GitHub</a>
          <a href="mailto:asrrajput123ajit@gmail.com">Email me</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Ajitsinh Rajput</span>
        <span className="cursor-credit">Cursors by SeyfDesigner on Flaticon{" "}<a href="https://www.flaticon.com/free-icon/cursor_8369109" target="_blank" rel="noopener noreferrer">Solid</a> · <a href="https://www.flaticon.com/free-icon/cursor_8369108" target="_blank" rel="noopener noreferrer">Outline</a></span>
        <a href="#content">Back to top ↑</a>
      </div>
    </footer>
  );
}
