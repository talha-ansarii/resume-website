import { Trophy } from "lucide-react";

const AchievementsSection = () => {
  const achievements = [
    "Top 3 percentile in JEE Main 2023 (1.4M+ students)",
    "Best Freshers Team - Vihaan007 Hackathon by IEEE DTU"
  ];

  return (
    <section className="mb-4">
      <h2 className="section-title flex items-center gap-2">
        <Trophy className="w-5 h-5 text-primary" />
        Achievements
      </h2>
      <div className="space-y-1.5">
        {achievements.map((achievement, index) => (
          <div key={index} className="flex items-start gap-2">
            <span className="text-primary text-base font-semibold mt-0.5 flex-shrink-0">•</span>
            <p className="text-sm text-foreground leading-relaxed flex-1">{achievement}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AchievementsSection;