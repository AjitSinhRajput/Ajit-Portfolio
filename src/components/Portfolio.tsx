import { assetPath } from "../utils/assets";
import { projects } from "../projects";
function ProductLink({ project }: { project: (typeof projects)[number] }) {
  return (
    <>
      {" "}
      {project.website && (
        <a
          className="product-url"
          href={project.website}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            "Visit the official " +
            project.title +
            " website (opens in a new tab)"
          }
        >
          Visit {project.title}{" "}
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M3 13 13 3M4 3h9v9" />
          </svg>
        </a>
      )}
    </>
  );
}
function projectURL(slug: string) {
  return assetPath("work/" + slug + "/");
}

function Art({ i }: { i: number }) {
  if (projects[i].independent) {
    return (
      <div className="art petals" aria-hidden="true">
        <svg viewBox="0 0 480 320" fill="none" stroke="currentColor">
          {Array.from({ length: 36 }, (_, j) => (
            <ellipse key={j} cx="240" cy="110" rx="47" ry="78"
              transform={`rotate(${j * 10} 240 160)`}
              strokeOpacity={0.38 + 0.35 * Math.cos(j * Math.PI / 3)} />
          ))}
          <circle cx="240" cy="160" r="16" fill="currentColor" />
        </svg>
      </div>
    );
  }
  return (
    <div className="art" aria-hidden="true">
      <svg viewBox="0 0 480 320" fill="none">
        {i === 0
          ? Array.from({ length: 40 }, (_, j) => (
              <path
                key={j}
                d={
                  "M-10 " +
                  (128 + j * 1.6) +
                  " C100 170 95 " +
                  (-100 + j * 11) +
                  " 208 155 S318 " +
                  (390 - j * 12) +
                  " 385 151 Q420 " +
                  (97 + j * 3) +
                  " 490 174"
                }
                stroke="currentColor"
                pathLength="1"
                strokeDasharray="1 1"
                strokeOpacity={0.35 + j / 80}
                strokeWidth="1.3"
              />
            ))
          : i === 1
            ? [2, 1, 0].map((j) => (
                <g
                  key={j}
                  transform={
                    "translate(240 " +
                    (105 + 56 * j) +
                    ") scale(1 .53) rotate(45)"
                  }
                >
                  <rect
                    x="-105"
                    y="-105"
                    width="210"
                    height="210"
                    rx="26"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill={["#258c83", "#125954", "#0b373e"][j]}
                  />
                  <path
                    d="M-44 0h88M0-44v88"
                    stroke="currentColor"
                    strokeWidth="23"
                  />
                </g>
              ))
            : Array.from({ length: 24 }, (_, j) => (
                <rect
                  key={j}
                  x={114 + j * 4}
                  y={34 + j * 4}
                  width={252 - j * 8}
                  height={252 - j * 8}
                  rx="17"
                  transform={"rotate(" + j * 3.75 + " 240 160)"}
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              ))}
      </svg>
    </div>
  );
}
export function CaseStudy({ index }: { index: number }) {
  const project = projects[index],
    previous = projects[(index + projects.length - 1) % projects.length],
    next = projects[(index + 1) % projects.length];
  return (
    <section className={"story f" + index}>
      <a className="back" href={assetPath("#work-" + project.slug)}>
        ← Back to selected work
      </a>
      <div className="story-top">
        <div>
          <p className="eyebrow">
            {project.owner} / {project.period}
          </p>
          <h1>{project.title}</h1>
          <p className="role">{project.headline}</p>
          <p className="lead">{project.description}</p>
          <ProductLink project={project} />
        </div>
        <Art i={index} />
      </div>
      <div className="credits">
        <div>
          {project.independent ? "Engagement" : "Company"}<strong>{project.owner}</strong>
        </div>
        <div>
          My role<strong>{project.role}</strong>
        </div>
        <div>
          Domain<strong>{project.type}</strong>
        </div>
      </div>
      {project.sections.map(([title, body]) => (
        <div className="chapter" key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
      ))}
      <p className="credit">
        {project.independent
          ? "I handled the WordPress implementation, responsive layouts and final testing independently."
          : `Professional work at ${project.owner}. This page describes my contribution to the team.`}
      </p>
      <nav className="project-nav" aria-label="Project navigation">
        <a rel="prev" href={projectURL(previous.slug)}>
          <span><span aria-hidden="true">←</span> Previous</span>
          <strong>{previous.title}</strong>
        </a>
        <a rel="next" href={projectURL(next.slug)}>
          <span>Next <span aria-hidden="true">→</span></span>
          <strong>{next.title}</strong>
        </a>
      </nav>
    </section>
  );
}
function Portfolio() {
  const additional = [
    {
      title: "Privacy-focused AI",
      description:
        "At Eonian, I used PrivateGPT for an enterprise document assistant where data privacy was a central requirement.",
    },
    {
      title: "Document processing",
      description:
        "I developed full-stack tools for working with text, images and documents, including OCR and language model integrations.",
    },
    {
      title: "Bilingual clinic websites",
      description:
        "At Evolvic, I build and maintain English and French websites for Canadian clinics, bringing together web development, accessibility and analytics.",
    },
    {
      title: "Attendance system",
      description:
        "For an academic project, I built a camera-based attendance application and later moved it from Flask to FastAPI and React.",
    },
    {
      title: "This portfolio",
      description:
        "I built this site with React and TypeScript. Each page is pre-rendered, and the interactive sculpture uses a mathematical curve drawn in the browser.",
    },
  ];
  return (
    <section className="work" id="portfolio">
      <p className="section-kicker">Portfolio</p>
      <h2>
        Selected <span>work.</span>
      </h2>
      {projects.map((project, i) => (
        <article
          className={"feature f" + i}
          key={project.slug}
          id={"work-" + project.slug}
        >
          <Art i={i} />
          <div className="case">
            <p className="eyebrow">
              0{i + 1} / {project.owner}
            </p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="case-links">
              <a
                className="story-link"
                href={projectURL(project.slug)}
                aria-label={"View my contribution to " + project.title}
              >
                View my contribution <span aria-hidden="true">→</span>
              </a>
              <ProductLink project={project} />
            </div>
          </div>
        </article>
      ))}
      <details className="more">
        <summary>More projects ({additional.length})</summary>
        <div className="more-grid">
          {additional.map((p) => (
            <article key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </article>
          ))}
        </div>
      </details>
    </section>
  );
}
export default Portfolio;
