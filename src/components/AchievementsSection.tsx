import { Trophy } from "lucide-react";

const AchievementsSection = () => {
  const achievements = [
  {
      text: "Selected as a ",
      link: { label: "Siemens Scholar", url: "https://www.siemens.com/en-gb/company/sustainability/corporate-citizenship-india/scholarship-program/" },
      suffix: " under the Siemens Scholarship Program, a merit-based four-year scholarship supporting engineering students with mentorship."
    },
    "Hackathon Award: \"Best Freshers Team\" award at Vihaan007, North India's Largest Student-Run Hackathon by IEEE DTU.",
    "Was in the top 3 percentile in JEE Main 2023 (out of 1.4 million+ students)."
  ];

  return (
    <section className="mb-4">
      <h2 className="section-title flex items-center gap-2">
        <Trophy className="w-5 h-5 text-primary" />
        Achievements and Awards
      </h2>
      <div className="space-y-1.5">
        {achievements.map((achievement, index) => (
          <div key={index} className="flex items-start gap-2">
            <span className="text-primary text-base font-semibold mt-0.5 flex-shrink-0">•</span>
            <p className="text-sm text-foreground leading-relaxed flex-1">
              {typeof achievement === "string" ? (
                achievement
              ) : (
                <>
                  {achievement.text}
                  <a
                    href={achievement.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {achievement.link.label}
                  </a>
                  {achievement.suffix}
                </>
              )}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AchievementsSection;
