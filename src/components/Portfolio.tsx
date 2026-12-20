function Portfolio() {
  const projects = [
    {
      id: "Louna-AI",
      decision:
        "I used CloudWatch to investigate delays of 7 to 13 minutes when transcription services started cold. I proposed keeping capacity warm and measuring startup separately from audio processing so we could tell which step was slow.",
      title: "Louna AI",
      type: "Clinical documentation",
      technologies: "React, FastAPI, Amazon Bedrock, AWS",
      description:
        "I added a way to retry transcription from an existing recording when processing fails. Clinicians can recover the session without recording it again.",
    },
    {
      id: "Patient7",
      decision:
        "I compared Next.js with React and Vite for a clinician-facing application and documented the trade-offs. I chose Vite for the client, then mapped access rules and audit trails to the steps clinicians take when reviewing and signing a chart.",
      title: "Patient7",
      type: "Electronic medical records",
      technologies: "React, TypeScript, Python, PostgreSQL",
      description:
        "I built scheduling and charting workflows, including controls for signing and locking clinical notes and role-based access to patient records.",
    },
    {
      id: "PrivateGPT",
      decision:
        "The client wanted to search documents using natural language without sending their contents to an external model. I set up PrivateGPT inside the client’s environment so the document processing and chat stayed on premises.",
      title: "PrivateGPT",
      type: "On-premises AI",
      technologies: "PrivateGPT, CRM integration",
      description:
        "In 2024, I configured document chat on the client’s infrastructure. Staff could ask questions about files while the documents and queries stayed on premises.",
    },
    {
      title: "Enterprise CRM Platform",
      type: "Professional",
      technologies: "React, FastAPI, PostgreSQL, Dynamics 365, Power Automate",
      description:
        "Role-based CRM serving 500+ users with secure access controls, customized Leads and Opportunities modules, approval workflows, and operational reporting.",
    },
    {
      title: "AI Expense Approval System",
      type: "Professional",
      technologies: "Power Apps, SharePoint, Power Automate, AI Builder OCR",
      description:
        "Low-code expense tracker using OCR extraction, structured SharePoint lists, permission models, and manager approval automation to reduce reporting effort.",
    },
    {
      title: "AI and Document Processing Platform",
      type: "Product",
      technologies: "Next.js, FastAPI, Hugging Face, Mistral, LLaMA, LLaVA",
      description:
        "Full-stack platform for image enhancement, OCR, background removal, and model-backed processing with credit-based workflows and API integrations.",
    },
    {
      title: "Bilingual Clinic Websites",
      type: "Healthcare",
      technologies: "Next.js, TypeScript, Google Tag Manager, GA4",
      description:
        "I maintain English and French clinic sites. I separate general analytics from conversion tracking so ad reports count appointment requests, contact forms and phone calls.",
    },
    {
      title: "Face Recognition Attendance",
      type: "Academic",
      technologies: "Python, Flask, OpenCV, JavaScript, CSV Reporting",
      description:
        "Webcam-based attendance system with face recognition, secure data handling, and automated attendance reports for administrators.",
    },
    {
      title: "Portfolio Website",
      type: "Personal",
      technologies: "React, TypeScript, Vite, Responsive UI",
      description:
        "I pre-rendered this site so visitors and crawlers can read every project before JavaScript loads. React adds the interactive controls.",
    },
  ];

  return (
    <section className="ajit-portfolio" id="portfolio">
      <p className="section-kicker">Projects</p>
      <h2 className="ajit-portfolio-heading">
        Selected <span>projects</span>
      </h2>
      <div className="ajit-portfolio-container">
        {projects.map((project) => (
          <div
            key={project.title}
            id={project.id ? "work-" + project.id : undefined}
            className="ajit-portfolio-box services-box"
          >
            <div className="ajit-portfolio-layer">
              <span className="project-type">{project.type}</span>
              <h3 className="ajit-portfolio-title">{project.title}</h3>
              <p className="ajit-portfolio-technologies">
                {project.technologies}
              </p>
              <p className="ajit-portfolio-description">
                {project.description}
              </p>
              {project.decision && (
                <details>
                  <summary>Engineering decisions</summary>
                  <p>{project.decision}</p>
                </details>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Portfolio;
