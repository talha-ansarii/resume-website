const ProjectsSection = () => {
  const projects = [
    {
      title: "Spider",
      description: "AI-powered development tool for rapid prototyping and app generation",
      techStack: ["Next.js", "AI Integration", "TypeScript"],
      links: {
        demo: "https://spider.talhaansari.in",
        github: "https://github.com/talha-ansarii/Spider",
      },
    },
    {
      title: "Repo Lens",
      description: "RAG-powered codebase navigation and automated documentation platform",
      techStack: ["Next.js", "tRPC", "RAG", "GenAI"],
      links: {
        demo: "https://repolens.talhaansari.in",
        github: "https://github.com/talha-ansarii/repolens",
      },
    },
    {
      title: "Seven Burgers",
      description: "Full-stack restaurant management platform with serverless architecture",
      techStack: ["React.js", "Cloudflare Workers", "PostgreSQL"],
      links: {
        demo: "https://sevenburgerss.talhaansari.in",
        github: "https://github.com/talha-ansarii/Seven-Burgers",
      },
    },
  ];

  return (
    <section className="mb-6">
      <h2 className="section-title">Key Projects</h2>
      <div className="space-y-3">
        {projects.map((project, index) => (
          <div key={index} className="border-l-4 border-l-primary/60 pl-4">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-bold text-foreground">{project.title}</h3>
              <div className="flex gap-2 text-xs">
                <a 
                  href={project.links.demo} 
                  className="text-primary hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Demo
                </a>
                <span className="text-muted-foreground">|</span>
                <a 
                  href={project.links.github} 
                  className="text-primary hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Code
                </a>
              </div>
            </div>
            
            <p className="text-sm text-foreground/90 mb-2">{project.description}</p>
            
            <div className="flex flex-wrap gap-1">
              {project.techStack.map((tech, idx) => (
                <span 
                  key={idx}
                  className="px-2 py-0.5 bg-muted text-xs text-foreground/80 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;