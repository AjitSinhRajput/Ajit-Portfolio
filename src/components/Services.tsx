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
    "Planning and development",
    "Claude Code is my main tool for planning features, writing code and debugging. I build reusable skills for recurring workflows and use Codex for focused changes and tests.",
  ],
  [
    "Agent orchestration and sandboxing",
    "I split work into tasks, define what each agent can access and run experiments in isolation. I check how the changes work together before merging them.",
  ],
  [
    "Everyday work and code review",
    "I use ChatGPT to clarify requirements, compare approaches and draft documentation. For a second review, I ask it to challenge assumptions and flag edge cases I may have missed.",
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
          <h3>AI-assisted engineering</h3>
          <p>
            I choose tools based on the work, from planning a feature to
            reviewing a pull request. I use Claude Code, OpenAI Codex and
            ChatGPT regularly, with occasional use of Google Antigravity.
            I review the code, run tests and decide what ships.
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
