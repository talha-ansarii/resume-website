import { Briefcase } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      position: "Tech Lead",
      company: "Distance Connect",
      website: "https://distanceconnect.in",
      duration: "Oct 2024 - Present",
      achievements: [
        "Spearheaded development of AI-powered ed-tech platform using T3 Stack (Next.js, TypeScript, tRPC, Prisma)",
        "Scaled platform to 500+ monthly active users with 99.9% uptime on GCP",
        "Integrated Google Calendar API and WebSocket chat, improving session attendance by 40%",
        "Led cross-functional team implementing CI/CD pipelines and automated deployments"
      ]
    },
    {
      position: "AI Engineer Intern", 
      company: "NeoCFO",
      website: "https://neocfo.io",
      duration: "May 2024 - July 2024",
      achievements: [
        "Built AI agents for bank and GST reconciliation, reducing manual effort by 60%",
        "Engineered real-time dashboard with data visualizations using React + FastAPI",
        "Developed intelligent chatbot using CrewAI, LangGraph, and Langchain for financial queries",
        "Integrated backend services with NestJS for seamless data flow between AI engine and frontend"
      ]
    }
  ];

  return (
    <section className="mb-6">
      <h2 className="section-title flex items-center gap-2">
        <Briefcase className="w-5 h-5 text-primary" />
        Professional Experience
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