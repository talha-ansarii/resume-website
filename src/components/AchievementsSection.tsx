const AchievementsSection = () => {
  const achievements = [
    "Top 3 percentile in JEE Main 2023 (1.4M+ students)",
    "Best Freshers Team - Vihaan007 Hackathon by IEEE DTU"
  ];

  return (
    <section className="mb-4">
      <h2 className="section-title">Achievements</h2>
      <div className="space-y-2">
        {achievements.map((achievement, index) => (
          <div key={index} className="flex items-start gap-2">
            <span className="text-primary font-bold mt-0.5">•</span>
            <p className="text-sm text-foreground leading-relaxed">{achievement}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AchievementsSection;