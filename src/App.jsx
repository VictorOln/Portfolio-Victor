import React, { useEffect } from "react";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Projetos from "./pages/Projetos";
import Contato from "./pages/Contato";

export default function App() {
  useEffect(() => {
    const container = document.getElementById("star-container");
    const createStar = () => {
      const star = document.createElement("div");
      star.className = "shooting-star";
      star.style.left = Math.random() * window.innerWidth + "px";
      star.style.top = "0px";
      const duration = Math.random() * 1.5 + 1.5; // Entre 1.5s e 3s
      star.style.animationDuration = duration + "s";
      container.appendChild(star);
      setTimeout(() => {
        star.remove();
      }, duration * 1000);
    };

    // INTERVALO DIMINUÍDO PARA 600ms (Mais estrelas aparecendo!)
    const interval = setInterval(createStar, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full relative bg-[#0a0514]">
      <div id="star-container" className="shooting-star-container"></div>

      <nav className="fixed top-0 w-full z-[100] bg-black/60 backdrop-blur-lg border-b border-purple-500/10 py-4 px-10 flex justify-between items-center text-white">
        <h1 className="font-black uppercase tracking-widest text-xl text-purple-500">
          Portfólio
        </h1>
        <div className="space-x-8 hidden md:flex text-sm font-bold">
          <a href="#home" className="hover:text-purple-500 transition-colors">
            HOME
          </a>
          <a href="#sobre" className="hover:text-purple-500 transition-colors">
            SOBRE
          </a>
          <a
            href="#projetos"
            className="hover:text-purple-500 transition-colors"
          >
            PROJETOS
          </a>
          <a
            href="#contato"
            className="hover:text-purple-500 transition-colors"
          >
            CONTATO
          </a>
        </div>
      </nav>

      <div className="relative z-10">
        <section id="home">
          <Home />
        </section>
        <section id="sobre">
          <Sobre />
        </section>
        <section id="projetos">
          <Projetos />
        </section>
        <section id="contato">
          <Contato />
        </section>
      </div>

      <footer className="py-10 text-center text-gray-600 border-t border-purple-500/10 relative z-10">
        <p>© 2026 Victor Oliveira</p>
      </footer>
    </div>
  );
}
