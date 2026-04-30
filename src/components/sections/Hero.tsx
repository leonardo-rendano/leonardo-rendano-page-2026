"use client";

import { useEffect, useState } from "react";

const lines = [
  "const dev = {",
  '  name: "Leonardo",',
  '  stack: ["React", "Next", "TS", "Node", "Python"],',
  '  focus: "Performance", "Escalabilidade", "Qualidade"',
  "}",
];

export function Hero() {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentText, setCurrentText] = useState("");

  useEffect(() => {
    if (currentLine >= lines.length) return;

    const fullText = lines[currentLine];
    let index = 0;

    const interval = setInterval(() => {
      setCurrentText(fullText.slice(0, index + 1));
      index++;

      if (index === fullText.length) {
        clearInterval(interval);

        setTimeout(() => {
          setDisplayedLines((prev) => [...prev, fullText]);
          setCurrentText("");
          setCurrentLine((prev) => prev + 1);
        }, 300);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [currentLine]);

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-blue-400 mb-3">👋 Olá, eu sou</p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
            Leonardo Rendano
          </h1>

          <h2 className="text-2xl md:text-3xl text-blue-400 font-semibold mb-6">
            Desenvolvedor React / Fullstack
          </h2>

          <p className="text-zinc-400 mb-8 max-w-lg">
            Construo aplicações modernas, performáticas e escaláveis usando
            React, Next.js, Node, TypeScript e Python. Experiência com projetos
            reais e clientes internacionais.
          </p>

          <div className="flex gap-4">
            <button
              onClick={scrollToProjects}
              className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-xl font-medium transition"
            >
              Ver projetos
            </button>
          </div>
        </div>

        <div className="relative hidden md:flex justify-center">
          <div className="w-[320px] h-[320px] rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-2xl absolute" />

          <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-[320px] shadow-xl">
            <p className="text-zinc-500 text-sm mb-4">stack.ts</p>

            <div className="text-sm font-mono text-zinc-300 space-y-2">
              {displayedLines.map((line, i) => (
                <p key={i} className={i !== 0 ? "ml-4" : ""}>
                  {line}
                </p>
              ))}

              {currentText && (
                <p className={currentLine !== 0 ? "ml-4" : ""}>
                  {currentText}
                  <span className="animate-pulse">|</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
