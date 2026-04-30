import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Ecoleta",
    description: "Plataforma para busca de pontos de coleta",
    image: "/projects/ecoleta.jpeg",
    stack: ["React", "HTML", "JavascriptScript", "CSS"],
    github: "#",
    demo: "#",
  },
  {
    title: "Pizza Shop - Dashboard",
    description: "Sistema de dashboard de uma pizzaria .",
    image: "/projects/pizza-shop-dashboard.png",
    stack: ["Next.js", "Next", "Radix UI"],
    github: "#",
    demo: "#",
  },
  {
    title: "OBotify - Spotify Web",
    description:
      "Aplicação que simula o spotify web em uma versão simplificada.",
    image: "/projects/obotify.png",
    stack: ["Node.js", "NestJS", "MongoDB", "React", "Vite", "Typescript"],
    github: "#",
    demo: "#",
  },
];

export function Projects() {
  return (
    <section id="projects" className="px-6 py-12">
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-2 mb-12">
          <span className="w-2 h-2 bg-blue-500 rounded-full" />
          <h2 className="text-xl font-semibold">Projetos</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-zinc-900/70 border border-zinc-800 rounded-2xl overflow-hidden backdrop-blur-xl hover:border-blue-500/50 transition-all hover:-translate-y-1"
            >
              <div className="h-48 bg-zinc-800 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold mb-2">{project.title}</h3>

                <p className="text-zinc-400 text-sm mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 bg-zinc-800 rounded-md text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition"
                  >
                    <FaGithub size={16} />
                    Código
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition"
                  >
                    <ExternalLink size={16} />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
