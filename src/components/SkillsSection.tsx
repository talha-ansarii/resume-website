import { Wrench } from "lucide-react";

const SkillsSection = () => {
  const skills = {
    "Programming Languages": ["JavaScript", "TypeScript", "Python", "Java", "C++"],
    "AI & Agentic Frameworks": ["LangChain", "LangGraph", "LLM Integration", "RAG", "Tool Calling", "Workflow Orchestration"],
    "Frontend Development": ["React.js", "Next.js", "Redux Toolkit", "Tailwind CSS"],
    "Backend Development": ["Node.js", "Express.js", "FastAPI", "Next.js"],
    "Databases and ORM": ["PostgreSQL", "MongoDB", "Prisma", "Drizzle"],
    "Cloud & DevOps": ["Google Cloud Platform (GCP)", "Amazon Web Services (AWS)", "Vercel", "Netlify", "Docker", "CI/CD"],
    "Developer Tools": ["Git", "GitHub", "GitLab"],
    "CS Fundamentals": ["Data Structures & Algorithms (DSA)", "OOPS", "OS", "DBMS", "CN"],
  };

  return (
    <section className="mb-6">
      <h2 className="section-title flex items-center gap-2">
        <Wrench className="w-5 h-5 text-primary" />
        Technical Skills
      </h2>
      <div className="space-y-3">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="flex flex-wrap items-start gap-2">
            <span className="font-semibold text-primary min-w-[180px] text-sm">{category}:</span>
            <div className="flex flex-wrap gap-1 flex-1">
              {items.map((item, idx) => (
                <span
                  key={idx}
                  className="text-foreground text-sm"
                >
                  {item}{idx < items.length - 1 && <span className="text-muted-foreground">, </span>}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
