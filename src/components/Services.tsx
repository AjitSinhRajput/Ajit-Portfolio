const groups = [
  [
    "Frontend",
    "React, TypeScript, Next.js",
    "Bilingual clinical interfaces and patient scheduling",
  ],
  [
    "Backend",
    "Python, FastAPI, PostgreSQL",
    "REST APIs, authentication and role-based permissions",
  ],
  [
    "Applied AI",
    "Amazon Bedrock, PrivateGPT, OCR",
    "Clinical notes, private document chat and data extraction",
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

export default function Services() {
  return (
    <section className="services" id="services">
      <p className="section-kicker">Skills</p>
      <h2 className="heading">
        Tools I use <span>in practice</span>
      </h2>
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
