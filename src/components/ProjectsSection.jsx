import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 6,
    title: "Talisman — AI Context Manager",
    description:
      "A self-hosted context manager that connects AI tools to a shared Markdown vault through MCP. Includes searchable project context, automatic coding-session capture, and a queued write path applied by a single vault writer. Built with Cloudflare Workers and D1, with Python tools for vault sync and session capture.",
    image: "/projects/talisman.svg",
    tags: ["MCP, Cloudflare Workers, D1, Python"],
    githubUrl: "https://github.com/23alcor/Talisman",
  },
  {
    id: 5,
    title: "Confiance — XRPL Lending Platform",
    description:
      "A hackathon lending app on the XRP Ledger, built with a five-person team. I built the Express API and the underwriting engine: an OFAC sanctions screen, a soft credit pull blended with on-ledger history into a 0–100 score, risk-based pricing, and an NFT score passport. A human broker approves every loan, and each decision's hash is written to the ledger so anyone can audit it.",
    image: "/projects/confiance.png",
    tags: ["TypeScript, Express, XRPL, React, SQLite"],
    githubUrl: "https://github.com/Jfrancisjr21/xrpl-hackathon",
  },
  {
    id: 2,
    title: "BerLabs — AI Newsletter Platform",
    description:
      "A full-stack AI-assisted newsletter platform that collects AI news from 20+ sources via RSS, clusters related coverage, and generates editorial summaries with the OpenAI API. Includes a private editorial dashboard with importance ranking and a double opt-in subscriber system, deployed on Next.js and Cloudflare Workers/D1.",
    image: "/projects/berlabs.png",
    tags: ["Next.js, React, TypeScript, Cloudflare, OpenAI"],
    demoUrl: "https://news.berlabs.dev",
  },
  {
    id: 4,
    title: "Token Usage — AI Capacity Planner",
    description:
      "A local-first macOS app that shows how much of your AI subscription capacity is left before you start a big task. A Rust collector normalizes Claude Code usage readings into separate five-hour and weekly windows with reset times, and a React dashboard in a Tauri shell displays them. Missing data is shown as unavailable rather than zero, and no prompts or credentials are ever collected.",
    image: "/projects/token-usage.png",
    tags: ["Tauri, Rust, React, TypeScript"],
    githubUrl: "https://github.com/23alcor/Usage-Token-Visualizer",
  },
  {
    id: 3,
    title: "Notion Webhook Server",
    description:
      "A FastAPI server that listens for Notion webhook events and automates workspace tasks in real time. Uses OAuth for secure authentication and is deployed behind Cloudflare, turning manual Notion updates into automated, event-driven workflows.",
    image: "/projects/project3.png",
    tags: ["Python, FastAPI, Cloudflare, OAuth"],
    githubUrl: "https://github.com/23alcor/Notion-Webhook-server",
  },
  {
    id: 1,
    title: "Legendary Motorsports Clone",
    description: "A front-end clone of GTA V’s Legendary Motorsport website built using HTML, CSS, and JavaScript. Features custom vehicle data sourced from in-game screenshots, showcasing skills in responsive UI design, DOM manipulation, and dynamic data rendering without frameworks..",
    image: "/projects/project1.png",
    tags: ["HTML, CSS, Javascript"],
    demoUrl: "https://23alcor.github.io/Legendary-Motorosports-Clone/",
    githubUrl:
      "https://github.com/23alcor/Legendary-Motorosports-Clone?tab=readme-ov-file",
  },


];

export const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Below are some of the projects I've worked on, showcasing my hands-on
          experience with both hardware and software development.
        </p>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${
            projects.length >= 3 ? "lg:grid-cols-3" : "max-w-2xl mx-auto"
          }`}
        >
          {projects.map((project, key) => (
            <div
              key={key}
              onClick={() => window.open(project.demoUrl || project.githubUrl, "_blank", "noopener,noreferrer")}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover cursor-pointer"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 "
                />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3" onClick={(e) => e.stopPropagation()}>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        className="text-foreground/80 hover:text-primary transition-colors duration-300"
                      >
                        {" "}
                        <ExternalLink size={20} />{" "}
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        className="text-foreground/80 hover:text-primary transition-colors duration-300"
                      >
                        {" "}
                        <Github size={20} />{" "}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a className="cosmic-button w-fit flex items-center mx-auto gap-2" 
          target="_blank"
          href='https://github.com/23alcor?tab=repositories'>
            Check My Github <ArrowRight size={16}/>
          </a>

        </div>
      </div>
    </section>
  );
};
