import { Briefcase } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      position: "Forward Deployed Engineer Intern",
      company: "Intellexia Tech",
      website: "https://www.transpera.io/en",
      duration: "Aug 2025 - July 2026",
      achievements: [
        "Developed customer-facing AI features across 15+ product modules including document translation, OCR, extraction, and workflow automation using Next.js, TypeScript, and Python on a production SaaS platform.",
        "Built a multi-tenant workflow orchestration system with org/project-level isolation and RBAC, enabling teams to design, run, and manage AI pipelines within isolated workspaces.",
        "Integrated 140+ API routes with 8+ async Python microservices through an event-driven architecture using Cloud Tasks and webhook callbacks to handle long-running document, audio, and video jobs.",
        "Provisioned GCP infrastructure as code using Terraform across 10+ services, establishing reproducible dev and prod environments for deployment.",
        "Configured CI/CD pipelines with GitHub Actions and Workload Identity Federation to auto-deploy pre-release merges to the dev environment, enabling continuous validation before production rollout.",
        "Managed production release promotion from pre-release (UAT) to prod, using protected branches, PR reviews, and automated deployments to ship stable builds to live GCP environments."
      ]
    },
    {
      position: "AI Engineer Intern",
      company: "NeoCFO",
      website: "https://neocfo.io",
      duration: "May 2025 - July 2025",
      achievements: [
        "Engineered AI agents to automate bank and GST reconciliation, reducing manual efforts.",
        "Built real-time dashboard with data visualizations from accounting platforms (Zoho Books, Tally), using React + FastAPI.",
        "Created a financial analytics chatbot using LangGraph and LangChain that streamlined data retrieval and delivered interactive visual insights.",
        "Integrated backend services with NestJS to enable seamless data exchange between the AI backend and Next.js frontend, improving system efficiency."
      ]
    }
  ];

  return (
    <section className="mb-6">
      <h2 className="section-title flex items-center gap-2">
        <Briefcase className="w-5 h-5 text-primary" />
        Experience
      </h2>
      <div className="space-y-4">
        {experiences.map((exp, index) => (
          <div key={index} className="border-l-4 border-l-primary pl-4 pb-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-lg font-bold text-foreground">{exp.position}</h3>
                <p className="text-primary font-medium">
                  {exp.website ? (
                    <a
                      href={exp.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {exp.company}
                    </a>
                  ) : (
                    exp.company
                  )}
                </p>
              </div>
              <span className="text-sm text-muted-foreground font-medium">{exp.duration}</span>
            </div>
            <ul className="space-y-1.5">
              {exp.achievements.map((achievement, idx) => (
                <li key={idx} className="text-sm text-foreground leading-relaxed flex items-start gap-2">
                  <span className="text-primary text-base font-semibold mt-0.5 flex-shrink-0">•</span>
                  <span className="flex-1">{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
