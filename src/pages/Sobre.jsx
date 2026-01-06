import React from "react";

export default function Sobre() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center px-6 py-20 bg-transparent">
      <div
        className="max-w-4xl flex flex-col md:flex-row items-center gap-12"
        data-aos="fade-up"
      >
        <div className="text-8xl text-purple-500 opacity-20 hidden md:block">
          {"{ }"}
        </div>
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-black text-white uppercase">
            Sobre <span className="text-purple-500">Mim</span>
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            Sou um apaixonado por tecnologia focado em criar experiências
            digitais incríveis. Estudo desenvolvimento front-end com foco em
            React e Tailwind CSS, sempre buscando unir um código limpo com um
            design moderno e intuitivo.
          </p>
          <p className="text-gray-400 text-lg">
            Meu objetivo é transformar ideias em realidade através da
            programação.
          </p>
        </div>
      </div>
    </div>
  );
}
