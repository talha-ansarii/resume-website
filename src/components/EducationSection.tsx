import { GraduationCap } from "lucide-react";

const EducationSection = () => {
  const education = [
    {
      degree: "Bachelor of Technology - Computer Science",
      institution: "Delhi Technological University",
      duration: "2023 - 2027",
      grade: "8.0 CGPA"
    },
    {
      degree: "CBSE Class XII",
      institution: "St. Columba's School", 
      duration: "2023",
      grade: "93.4%"
    }
  ];

  return (
    <section className="mb-6">
      <h2 className="section-title flex items-center gap-2">
        <GraduationCap className="w-5 h-5 text-primary" />
        Education
      </h2>
      <div className="space-y-3">
        {education.map((edu, index) => (
          <div key={index} className="border-l-4 border-l-primary/40 pl-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-foreground">{edu.degree}</h3>
                <p className="text-sm text-foreground/80">{edu.institution}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">{edu.duration}</p>
                <p className="text-sm font-semibold text-primary">{edu.grade}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;