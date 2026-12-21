const groups = [
  [
    "System architecture",
    "Requirements and system design",
    "I map user workflows to data models, API contracts and service boundaries.",
  ],
  [
    "Testing",
    "Automated and acceptance tests",
    "I turn requirements into test cases and add regression checks when I fix a defect.",
  ],
  [
    "CI/CD",
    "GitHub Actions, Docker, AWS",
    "I automate builds and deployments, verify releases and monitor production.",
  ],
  [
    "Frontend",
    "React, TypeScript, Next.js",
    "Accessible, responsive interfaces and multilingual workflows",
  ],
  [
    "Backend",
    "Python, FastAPI, PostgreSQL",
    "REST APIs, authentication and role-based permissions",
  ],
  [
    "Applied AI",
    "Amazon Bedrock, PrivateGPT, OCR",
    "Document analysis, private document chat and data extraction",
  ],
  [
    "Infrastructure",
    "AWS ECS, RDS, CloudWatch, Docker",
    "Deployment, monitoring and incident recovery",
  ],
  [
    "Product systems",
    "Stripe, OAuth, webhooks",
    "Subscriptions, trial access and account management",
  ],
  [
    "Business workflows",
    "Dynamics 365, Power Apps, Power Automate",
    "CRM customization and approval workflows",
  ],
];

const workflow = [
  [
    "Sandboxing",
    "I isolate experiments and run changes in controlled environments so I can test an idea before it reaches shared code.",
  ],
  [
    "Agent harnesses",
    "I set up the context, permissions and checks an agent needs to work within a defined scope. I use test results to decide whether a change is ready for review.",
  ],
  [
    "Agent orchestration",
    "I split work into focused tasks, sequence the dependencies and bring the results together. I review the combined changes and run tests before release.",
  ],
];
export default function Services() {
  return (
    <section className="services" id="services">
      <p className="section-kicker">Skills</p>
      <h2 className="heading">
        Skills <span>and tools.</span>
      </h2>
      <article className="workflow">
        <div className="workflow-intro">
          <p className="eyebrow">Daily workflow</p>
          <h3>Engineering with Claude Code</h3>
          <p>
            I use Claude Code every day to plan changes, debug issues and test
            implementations. I build reusable skills for recurring workflows
            and choose which tools each agent can use. I review the code and
            take responsibility for what ships.
          </p>
        </div>
        <ol>
          {workflow.map(([name, body], i) => (
            <li key={name}>
              <span aria-hidden="true">0{i + 1}</span>
              <div>
                <h4>{name}</h4>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </article>
      <div className="skill-grid">
        {groups.map(([name, tools, use]) => (
          <article key={name}>
            <h3>{name}</h3>
            <strong>{tools}</strong>
            <p>{use}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
