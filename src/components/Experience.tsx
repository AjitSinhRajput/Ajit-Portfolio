const roles = [
  {
    milestone: "03",
    title: "Software Engineer",
    company: "Evolvic",
    location: "Montreal, Canada | Remote",
    period: "Nov 2025 - Present",
    summary:
      "I joined Evolvic part-time in November 2025, continued through a co-op from January to April 2026 and became a permanent software engineer in May 2026. I lead development of Louna AI from requirements and architecture to production support.",
    highlights: [
      "I shape technical plans for Patient7 and coordinate delivery with product, design and QA.",
      "I work with QA on acceptance tests, automate deployments through CI/CD and investigate issues after release.",
      "On healthcare projects, I follow HIPAA privacy and security requirements and SOC 2 controls when designing access permissions and handling sensitive data.",
    ],
  },
  {
    milestone: "02",
    title: "Software Engineer",
    company: "Eonian Software Solutions",
    location: "Ahmedabad, India",
    period: "Jan 2024 - Dec 2024",
    summary:
      "Delivered enterprise CRM and automation systems for 500+ users across full-stack and Microsoft business platforms.",
    highlights: [
      "Developed CRM features and integrations for teams with different business responsibilities.",
      "Delivered document processing and privacy-focused AI capabilities alongside workflow automation.",
      "Helped reduce manual operational effort by about 30% across approval, expense and reporting workflows.",
    ],
  },
  {
    milestone: "01",
    title: "Software Engineering Intern",
    company: "TatvaSoft",
    location: "Ahmedabad, India",
    period: "Jun 2023 - Dec 2023",
    summary:
      "Built React and Node.js application features while working through Agile delivery, REST APIs, and relational schema design.",
    highlights: [
      "Improved web application performance by about 20%.",
      "Designed REST API endpoints and database schemas.",
      "Collaborated with engineers through Agile ceremonies, SDLC practices, Jira, and Confluence.",
    ],
  },
];

function Experience() {
  return (
    <section className="experience" id="experience">
      <p className="section-kicker">Experience</p>
      <h2 className="heading">
        Where I’ve <span>worked.</span>
      </h2>
      <div className="timeline">
        {roles.map((role) => (
          <article
            className="timeline-item"
            key={`${role.company}-${role.title}`}
          >
            <div className="timeline-marker" aria-hidden="true">
              <span>{role.milestone}</span>
            </div>
            <div className="timeline-meta">
              <span>{role.period}</span>
              <small>{role.location}</small>
            </div>
            <div className="timeline-content">
              <h3>{role.title}</h3>
              <strong>{role.company}</strong>
              <p>{role.summary}</p>
              <ul>
                {role.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
