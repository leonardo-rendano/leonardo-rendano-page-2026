"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800 mt-20 w-full">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-zinc-300 font-medium">Leonardo Rendano</p>
            <p className="text-zinc-500 text-sm">
              Desenvolvedor React / Fullstack
            </p>
          </div>

          <div className="flex gap-6 text-sm text-zinc-400">
            <button
              onClick={() =>
                document
                  .getElementById("home")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="hover:text-white transition"
            >
              Início
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("about")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="hover:text-white transition"
            >
              Sobre
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="hover:text-white transition"
            >
              Projetos
            </button>

          </div>

          <div className="flex gap-4">
            <a
              href="https://github.com/leonardo-rendano"
              target="_blank"
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-blue-500/50 transition"
            >
              <FaGithub size={18} />
            </a>

            <a
              href="https://www.linkedin.com/in/leonardo-campanhao-rendano"
              target="_blank"
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-blue-500/50 transition"
            >
              <FaLinkedin size={18} />
            </a>

            <a
              href="mailto:leonardo.rendano@email.com"
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-blue-500/50 transition"
            >
              <HiOutlineMail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-zinc-600">
          © {year} Leonardo Rendano. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
