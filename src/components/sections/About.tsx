import { Code2, Heart, Smartphone, Zap } from "lucide-react";

export function About() {
  return (
    <section id="about" className="px-6 flex items-center">
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 bg-blue-500 rounded-full" />
            <h2 className="text-xl font-semibold">Sobre mim</h2>
          </div>

          <p className="text-zinc-400 mb-6 leading-relaxed max-w-xl">
            Sou desenvolvedor Fullstack com foco em React, Next, Node e Python.
            Gosto de transformar ideias em produtos digitais incríveis, sempre
            buscando performance, acessibilidade e uma ótima experiência para o
            usuário.
            <br />
            <br />
            Atualmente, estou sempre aprendendo e explorando novas tecnologias.
          </p>

          <a
            href="https://www.linkedin.com/in/leonardo-campanhao-rendano"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-zinc-700 hover:border-blue-400 px-5 py-2 rounded-lg transition text-sm inline-block"
          >
            Mais sobre mim →
          </a>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 blur-2xl rounded-3xl" />

          <div className="relative bg-zinc-900/80 border border-zinc-800 rounded-3xl p-6 grid grid-cols-2 gap-6 backdrop-blur-xl">
            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-xl bg-blue-500/10">
                <Code2 className="text-blue-400" size={20} />
              </div>
              <div>
                <h3 className="font-medium mb-1">Foco</h3>
                <p className="text-zinc-400 text-sm">
                  Desenvolvimento de interfaces com React e TypeScript
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-xl bg-blue-500/10">
                <Zap className="text-blue-400" size={20} />
              </div>
              <div>
                <h3 className="font-medium mb-1">Performance</h3>
                <p className="text-zinc-400 text-sm">
                  Aplicações rápidas e otimizadas para a melhor experiência
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-xl bg-blue-500/10">
                <Smartphone className="text-blue-400" size={20} />
              </div>
              <div>
                <h3 className="font-medium mb-1">Responsivo</h3>
                <p className="text-zinc-400 text-sm">
                  Layouts adaptáveis para qualquer dispositivo
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-xl bg-blue-500/10">
                <Heart className="text-red-400" size={20} />
              </div>
              <div>
                <h3 className="font-medium mb-1">Paixão</h3>
                <p className="text-zinc-400 text-sm">
                  Apaixonado por código e por resolver problemas
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
