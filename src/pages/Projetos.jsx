import React from "react";

export default function Projetos() {
  const meusProjetos = [
    {
      id: 1,
      titulo: "DuoLibras",
      desc: "Realizei o front-end desse projeto educaional produzido para a matéria de libras junto com meus companheiros de classe.",
      link: "https://github.com/guilhermaum/projeto-libras.git",
    },
    {
      id: 2,
      titulo: "Projeto2",
      desc: "lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      link: "#",
    },
    {
      id: 3,
      titulo: "UI/UX Figma",
      desc: "Design do Portfólio.",
      link: "https://www.figma.com/design/lewcIJqfIBo9LaodbHmZSn/portfolio?node-id=0-1",
      img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400",
    },
  ];

  return (
    <div className="min-h-screen w-full py-20 px-6 md:px-24 bg-transparent">
      <div className="text-center mb-16" data-aos="zoom-in">
        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-widest">
          Meus Projetos
        </h2>
        <div className="h-1 w-20 bg-purple-500 mx-auto mt-4"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {meusProjetos.map((p) => (
          <div
            key={p.id}
            className="group bg-[#161122]/80 backdrop-blur-sm rounded-3xl overflow-hidden border border-purple-500/10 hover:border-purple-500/40 transition-all duration-300 shadow-2xl"
            data-aos="fade-up"
            data-aos-delay={p.id * 150}
          >
            <div className="h-48 overflow-hidden">
              <img
                src={p.img}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-8 text-center">
              <h3 className="text-xl font-bold text-white mb-2">{p.titulo}</h3>
              <p className="text-gray-500 mb-6 text-sm">{p.desc}</p>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-purple-500 text-purple-500 px-6 py-2 rounded-full hover:bg-purple-500 hover:text-white transition-all text-sm font-bold"
              >
                {p.id === 3 ? "VER NO FIGMA" : "VER MAIS"}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
