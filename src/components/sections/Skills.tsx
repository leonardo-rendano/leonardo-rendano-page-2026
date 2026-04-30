import {
  DiAws,
  DiMongodb,
  DiNodejsSmall,
  DiPostgresql,
  DiPython,
  DiReact,
} from "react-icons/di";

import {
  SiFastapi,
  SiGit,
  SiNestjs,
  SiNextdotjs,
  SiReactquery,
  SiRedux,
  SiTailwindcss,
} from "react-icons/si";

const skills = [
  { name: "React", icon: DiReact, color: "text-cyan-400" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
  { name: "Node.js", icon: DiNodejsSmall, color: "text-green-500" },
  { name: "NestJS", icon: SiNestjs, color: "text-red-500" },
  { name: "Python", icon: DiPython, color: "text-yellow-400" },
  { name: "FastAPI", icon: SiFastapi, color: "text-green-400" },
  { name: "AWS", icon: DiAws, color: "text-orange-400" },
  { name: "PostgreSQL", icon: DiPostgresql, color: "text-blue-400" },
  { name: "MongoDB", icon: DiMongodb, color: "text-green-600" },
  { name: "Redux", icon: SiRedux, color: "text-blue-600" },
  { name: "React Query", icon: SiReactquery, color: "text-red-400" },
  { name: "React Native", icon: DiReact, color: "text-purple-400" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-400" },
  { name: "Git", icon: SiGit, color: "text-orange-400" },
];
export function Skills() {
  return (
    <section id="skills" className="py-28 px-6 w-full">
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-2 mb-10">
          <span className="w-2 h-2 bg-blue-500 rounded-full" />
          <h2 className="text-xl font-semibold">Habilidades</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-6">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <div
                key={skill.name}
                className="group bg-zinc-900/70 border border-zinc-800 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 backdrop-blur-xl hover:border-blue-500/50 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <Icon
                  size={32}
                  className={`${skill.color} group-hover:scale-110 transition`}
                />

                <span className="text-sm text-zinc-300 text-center">
                  {skill.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
