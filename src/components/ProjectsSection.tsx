import { Folder, ExternalLink, Github } from "lucide-react";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Spider",
      details: [
        { label: "Problem", text: "Building UI prototypes and websites was difficult, taking significant time and slowing down iterations." },
        { label: "Solution", text: "Engineered Spider, an AI-powered prototyping tool using Next.js, Inngest, cloud sandboxing and OpenAI API, enabling instant project generation, editing, and sandboxed iteration." },
        { label: "Impact", text: "Reduced prototyping time and improved development efficiency, accelerating feature delivery." }
      ],
      techStack: ["Next.js", "Inngest", "OpenAI API", "TypeScript"],
      links: {
        demo: "https://spider.talhaansari.in/",
        github: "https://github.com/talha-ansarii/Spider",
      },
    },
    {
      title: "Small GPT (Chrome Extension)",
      details: [
        { label: "Problem", text: "AI usage while browsing is slow due to context switching and lack of grounded responses for selected text / PDFs." },
        { label: "Solution", text: "Built Small GPT (Chrome extension) to deliver context-grounded streaming responses for any web content, with clean markdown output, quick actions (Explain/Summarize), and dark/light themes; designed privacy-first workflow where only selected text + minimal page context is sent." },
        { label: "Impact", text: "Shipped to Chrome Web Store and published as a real-world productivity tool which got 300+ installs." }
      ],
      techStack: ["Chrome Extension", "JavaScript", "OpenAI API"],
      links: {
        demo: "https://chromewebstore.google.com/detail/small-gpt/kfmbaejmjhedlignlecdjipilglakadi?hl=en",
        github: "https://github.com/talha-ansarii/Small-GPT",
      },
    },
    {
      title: "Seven Burgers",
      details: [
        { label: "Problem", text: "Manual management of blogs and data was inefficient, reducing engagement and slowing content updates." },
        { label: "Solution", text: "Built a full-stack CMS for restaurants using React.js, Hono.js for Cloudflare Workers (serverless), and PostgreSQL, with role-based authentication for secure CRUD operations." },
        { label: "Impact", text: "Streamlined content management, enabling faster updates and improving user engagement through regularly refreshed blog content." }
      ],
      techStack: ["React.js", "Hono.js", "Cloudflare Workers", "PostgreSQL"],
      links: {
        demo: "https://sevenburgerss.talhaansari.in/",
        github: "https://github.com/talha-ansarii/Seven-Burgers",
      },
    },
  ];

  return (
    <section className="mb-6">
      <h2 className="section-title flex items-center gap-2">
        <Folder className="w-5 h-5 text-primary" />
        Academic Projects
      </h2>
      <div className="space-y-4">
        {projects.map((project, index) => (
          <div key={index} className="border-l-4 border-l-primary/60 pl-4">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-foreground">{project.title}</h3>
              <div className="flex gap-3 text-xs">
                <a
                  href={project.links.demo}
                  className="text-primary hover:underline flex items-center gap-1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-3 h-3" />
                  Demo
                </a>
                <a
                  href={project.links.github}
                  className="text-primary hover:underline flex items-center gap-1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="w-3 h-3" />
                  Code
                </a>
              </div>
            </div>

            <ul className="space-y-1.5 mb-2">
              {project.details.map((detail, idx) => (
                <li key={idx} className="text-sm text-foreground leading-relaxed flex items-start gap-2">
                  <span className="text-primary text-base font-semibold mt-0.5 flex-shrink-0">•</span>
                  <span className="flex-1">
                    <span className="font-semibold">{detail.label}:</span> {detail.text}
                  </span>
                </li>
              ))}
            </ul>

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
