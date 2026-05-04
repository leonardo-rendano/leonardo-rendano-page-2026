import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { About } from "@/components/sections/About";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-black text-white font-sans min-h-screen">
      <Navbar />

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Footer />
    </div>
  );
}
