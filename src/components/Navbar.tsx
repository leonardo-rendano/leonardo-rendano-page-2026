"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [open, setOpen] = useState(false);

  const handleScroll = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          
          <h1 className="text-blue-400 font-semibold text-lg">
            {"</>"} Leonardo Rendano
          </h1>

          <nav className="hidden md:flex gap-8 text-sm text-zinc-300">
            <button onClick={() => handleScroll("home")}>Início</button>
            <button onClick={() => handleScroll("about")}>Sobre</button>
            <button onClick={() => handleScroll("projects")}>Projetos</button>
          </nav>

          <button
            className="md:hidden text-zinc-300"
            onClick={() => setOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      <aside
        className={`fixed top-0 right-0 h-full w-72 bg-zinc-900 border-l border-zinc-800 z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
          <button onClick={() => setOpen(false)}>
            <X size={22} />
          </button>
        </div>

        <nav className="flex flex-col gap-6 px-6 py-6 text-zinc-300">
          <button onClick={() => handleScroll("home")}>Início</button>
          <button onClick={() => handleScroll("about")}>Sobre</button>
          <button onClick={() => handleScroll("projects")}>Projetos</button>
        </nav>
      </aside>
    </>
  );
}