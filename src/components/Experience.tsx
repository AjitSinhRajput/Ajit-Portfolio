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
      "Built scheduling and patient record features for Patient7 with React, TypeScript, FastAPI and PostgreSQL.",
      "Defined API contracts and moved features into independently deployed services. I review and test changes made with Claude Code before release.",
      "Integrated Stripe subscriptions, coupon logic, trial onboarding, GA4, GTM, and LinkedIn Insight Tag.",
      "Deployed services on AWS ECS Fargate and investigated production failures using CloudWatch.",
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
      "Set up PrivateGPT on premises for a German client so staff could query internal documents locally.",
      "Built role-based CRM features with React, FastAPI, PostgreSQL, authentication, and authorization.",
      "Customized Dynamics 365 Sales modules including Leads, Opportunities, and security roles.",
      "Designed Power Apps, SharePoint lists/forms/permissions, Power Automate approval flows, and custom connectors.",
      "Integrated Razorpay and automated expense processing, notifications and reporting. Together these workflows cut manual effort by about 30%.",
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
        Production work across <span>SaaS, CRM, automation,</span> and AI.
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
