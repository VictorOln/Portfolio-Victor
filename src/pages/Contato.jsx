import React, { useState } from "react";

export default function Contato() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    mensagem: "",
  });
  const enviarWhatsApp = (e) => {
    e.preventDefault();
    const texto = `*Novo Contato*%0A*Nome:* ${formData.nome}%0A*E-mail:* ${formData.email}%0A*Msg:* ${formData.mensagem}`;
    window.open(
      `https://api.whatsapp.com/send?phone=5588988960854&text=${texto}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center py-20 px-6 bg-transparent">
      <div className="text-center mb-12" data-aos="zoom-in">
        <h2 className="text-4xl md:text-5xl font-black text-purple-500 uppercase">
          Contato
        </h2>
      </div>
      <form
        onSubmit={enviarWhatsApp}
        className="w-full max-w-lg bg-[#161122]/80 backdrop-blur-sm p-8 rounded-3xl border border-purple-500/20 shadow-2xl"
        data-aos="fade-up"
      >
        <div className="mb-4 text-left">
          <label className="block text-gray-400 text-sm mb-2">Nome</label>
          <input
            type="text"
            required
            className="w-full bg-[#0a0514] border border-purple-500/20 rounded-xl p-3 text-white outline-none"
            onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
          />
        </div>
        <div className="mb-4 text-left">
          <label className="block text-gray-400 text-sm mb-2">E-mail</label>
          <input
            type="email"
            required
            className="w-full bg-[#0a0514] border border-purple-500/20 rounded-xl p-3 text-white outline-none"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>
        <div className="mb-6 text-left">
          <label className="block text-gray-400 text-sm mb-2">Mensagem</label>
          <textarea
            required
            className="w-full bg-[#0a0514] border border-purple-500/20 rounded-xl p-3 text-white outline-none h-32"
            onChange={(e) =>
              setFormData({ ...formData, mensagem: e.target.value })
            }
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full bg-[#25D366] text-white font-bold py-3 rounded-xl hover:bg-[#128C7E] transition-all"
        >
          WhatsApp
        </button>
      </form>
    </div>
  );
}
