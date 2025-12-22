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
          <iframe src="https://tradex.intellexia.ai/superset/dashboard/p/nWYLVBkLJPA" width="100%" height="600px"></iframe>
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
