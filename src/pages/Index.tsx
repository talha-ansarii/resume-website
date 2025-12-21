import ResumeHeader from "@/components/ResumeHeader";
import EducationSection from "@/components/EducationSection"; 
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import AchievementsSection from "@/components/AchievementsSection";

const Index = () => {
  return (
    <>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="resume-container">
          <div style={{ position: "relative", width: "100%", height: 0, paddingBottom: "56.25%" }}>
            <iframe
              src="https://04814b7f.us1a.app.preset.io/superset/dashboard/8/?native_filters_key=pfxABxq9x10"
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
              frameBorder="0"
              allowFullScreen
            >
            </iframe>
          </div>
          <ResumeHeader />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
          <AchievementsSection />
        </div>
      </div>
    </>
  );
};

export default Index;
