import { assetPath } from "../utils/assets";

const Home: React.FC = () => {
  return (
    <section className="home" id="home">
      <div className="hero-shell">
        <div className="home-content">
          <p className="section-kicker">London, Ontario · Canada</p>
          <h1>Ajitsinh Rajput</h1>
          <p className="role-title">
            <span className="multiple-text">Full-Stack Software Engineer</span>
          </p>
          <p className="hero-subtitle">
            I build healthcare software and AI tools. I work with users to
            understand the problem, ship the solution and support it in
            production.
          </p>
          <div className="hero-signals">
            <span>React + TypeScript</span>
            <span>AWS + PostgreSQL</span>
            <span>Python + FastAPI</span>
            <span>Amazon Bedrock</span>
          </div>
          <div className="hero-actions">
            <a href="#portfolio" className="btn">
              View Projects
            </a>
            <a
              href={assetPath("AjitResume.pdf")}
              download="Ajitsinh_Rajput_Software_Engineer_Resume.pdf"
              className="btn btn-secondary"
            >
              Download Resume
            </a>
          </div>
          <div className="social-media">
            <a
              href="https://www.linkedin.com/in/ajitsinh-rajput-7961b5233/"
              aria-label="LinkedIn profile"
            >
              LinkedIn
            </a>
            <a href="mailto:asrrajput123ajit@gmail.com" aria-label="Email Ajit">
              Email
            </a>
            <a
              href="https://github.com/AjitSinhRajput"
              aria-label="GitHub profile"
            >
              GitHub
            </a>
          </div>
        </div>

        <aside className="home-visual" aria-label="Selected work">
          <div className="work-index">
            <p className="section-kicker">Selected work</p>
            {[
              ["Louna AI", "Recovering interrupted transcriptions"],
              ["Patient7", "Scheduling and clinical records"],
              ["PrivateGPT", "Document chat on private infrastructure"],
            ].map(([name, summary], index) => (
              <a key={name} href={"#work-" + name.replace(" ", "-")}>
                <span>0{index + 1}</span>
                <div>
                  <strong>{name}</strong>
                  <p>{summary}</p>
                </div>
                <span aria-hidden="true">↘</span>
              </a>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Home;
