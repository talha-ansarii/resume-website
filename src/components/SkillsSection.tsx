import { Wrench } from "lucide-react";

const SkillsSection = () => {
  const skills = {
    "Programming": ["JavaScript", "TypeScript", "Python", "HTML", "CSS"],
    "Frontend": ["React.js", "Next.js", "Redux Toolkit", "GSAP"],
    "Backend": ["Node.js", "Express.js", "NestJS", "Prisma"],
    "Database": ["MongoDB", "MySQL", "PostgreSQL"],
    "Cloud & Tools": ["GCP", "Vercel", "Git", "GitHub"],
  };

  return (
    <section className="mb-6">
      <h2 className="section-title flex items-center gap-2">
        <Wrench className="w-5 h-5 text-primary" />
        Technical Skills
      </h2>
      <div className="space-y-3">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-primary min-w-[100px] text-sm">{category}:</span>
            <div className="flex flex-wrap gap-1">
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