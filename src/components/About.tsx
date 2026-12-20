function About() {
  const strengths = [
    "React, TypeScript, FastAPI, PostgreSQL",
    "OAuth, RBAC, JWT, secure data flows",
    "AWS EC2, S3, RDS, Bedrock, Transcribe",
    "Power Apps, Power Automate, SharePoint, Dynamics 365",
  ];

  return (
    <section className="about" id="about">
      <div className="about-content">
        <p className="section-kicker">Profile</p>
        <h2 className="heading">
          From requirements to <span>production support.</span>
        </h2>
        <p>
          At Evolvic, I work on clinical documentation and practice management.
          One problem I tackled was how to recover a failed transcription
          without asking a clinician to record the session again.
        </p>
        <p>
          At Eonian, the challenge was privacy. In 2024, I set up PrivateGPT so
          staff could ask questions about internal documents without sending
          them to an external AI service.
        </p>
      </div>
      <div className="about-proof">
        <div className="proof-card">
          <span>Current Role</span>
          <strong>Software Engineer at Evolvic</strong>
          <p>Healthcare SaaS using React, TypeScript, FastAPI, PostgreSQL.</p>
        </div>
        <div className="proof-card">
          <span>Education</span>
          <strong>Fanshawe College | GPA 4.12 / 4.20</strong>
          <p>
            Mobile Application Development, completed April 2026. President’s
            Honour Roll and Dean’s Honour Roll.
          </p>
        </div>
        <div className="proof-card">
          <span>Bachelor's Degree</span>
          <strong>B.E. Computer Engineering | CGPA 8.01 / 10</strong>
          <p>L.J. Institute of Engineering & Technology, India.</p>
        </div>
        <ul className="strength-list">
          {strengths.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default About;
