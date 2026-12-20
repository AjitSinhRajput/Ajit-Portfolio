function Portfolio() {
  const projects = [
    {
      id: "Louna-AI",
      title: "Louna AI",
      type: "Clinical documentation",
      technologies: "React, FastAPI, Amazon Bedrock, AWS",
      description:
        "I added a way to retry transcription from an existing recording when processing fails. Clinicians can recover the session without recording it again.",
    },
    {
      id: "Patient7",
      title: "Patient7",
      type: "Electronic medical records",
      technologies: "React, TypeScript, Python, PostgreSQL",
      description:
        "I built scheduling and charting workflows, including controls for signing and locking clinical notes and role-based access to patient records.",
    },
    {
      id: "PrivateGPT",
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
      title: "AI & Image Processing Platform",
      type: "Product",
      technologies: "Next.js, FastAPI, Hugging Face, Mistral, LLaMA, LLaVA",
      description:
        "Full-stack platform for image enhancement, OCR, background removal, and model-backed processing with credit-based workflows and API integrations.",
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
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Portfolio;
