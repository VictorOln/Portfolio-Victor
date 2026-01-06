import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row items-center justify-center gap-12 px-6 pt-24 pb-12 bg-transparent">
      <div
        className="max-w-xl space-y-6 text-center md:text-left"
        data-aos="fade-right"
      >
        <h2 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
          Olá, me chamo <br />
          <span className="text-[#a855f7]">Victor Oliveira</span>
        </h2>
        <p className="text-xl md:text-2xl text-gray-400 font-light">
          Desenvolvedor Front-end
        </p>
        <div className="pt-4">
          <a
            href="#sobre"
            className="bg-[#a855f7] hover:bg-[#9333ea] text-white font-bold py-4 px-12 rounded-full text-lg shadow-lg inline-block transition-all"
          >
            Venha me conhecer
          </a>
        </div>
      </div>
      <div className="relative" data-aos="fade-left">
        <div className="w-64 h-72 md:w-80 md:h-96 bg-[#1a1a1a] rounded-tl-[80px] rounded-br-[80px] overflow-hidden border-2 border-purple-500/30">
          <img
            src="/minha-foto.png"
            alt="Victor"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/320x380/1a1a1a/a855f7?text=Foto";
            }}
          />
        </div>
        <div className="absolute -inset-4 bg-purple-600/20 blur-[60px] rounded-full -z-10"></div>
      </div>
    </div>
  );
}
