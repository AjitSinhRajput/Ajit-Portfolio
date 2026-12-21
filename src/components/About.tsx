function About() {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <p className="section-kicker">About</p>
        <h2 className="heading">
          How I <span>work.</span>
        </h2>
        <p>
          I start by asking users to walk me through their day. Before I start
          building, I want to understand what slows people down, what needs to
          stay familiar and how we will know the change helped.
        </p>
        <p>
          I like learning new tools when the problem calls for them. I also stay
          involved after launch, reading logs, tracing failures and working with
          the team to make the next release more reliable.
        </p>
      </div>
      <div className="about-proof">
        <div className="proof-card">
          <span>Current Role</span>
          <strong>Software Engineer at Evolvic</strong>
          <p>Architecture, development and production support for Louna AI and Patient7.</p>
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
      </div>
    </section>
  );
}

export default About;
