"use client";

import { useState } from "react";
import Image from "next/image";

const TELAS = [
  {
    nome: "Painel",
    imagem: "/previa/painel.jpg",
    texto: "Prejuízo, erros, tempo fora do ar e risco na primeira tela, com o resumo do que aconteceu.",
  },
  {
    nome: "Erros e correção",
    imagem: "/previa/erros.jpg",
    texto: "Cada erro encontrado no log, com a sugestão de código ao lado e um botão para copiar.",
  },
  {
    nome: "Relatório em PDF",
    imagem: "/previa/relatorio.jpg",
    texto: "Um documento pronto para anexar no e-mail ou no chamado, com o cálculo explicado.",
  },
  {
    nome: "Perfil",
    imagem: "/previa/perfil.jpg",
    texto: "Histórico das análises, prejuízo somado e os dados da conta em um só lugar.",
  },
];

// Fotos das telas do sistema, trocadas pelos botões
export default function Previa() {
  const [atual, setAtual] = useState(0);
  const tela = TELAS[atual];

  return (
    <section id="painel" className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto scroll-mt-16">
      <div className="grid lg:grid-cols-[300px_1fr] gap-6 lg:gap-10 items-center">
        <div>
          <h2 className="titulo-secao !text-3xl sm:!text-4xl">Veja o BugCost por dentro</h2>

          <div className="mt-6 flex flex-wrap lg:flex-col gap-2">
            {TELAS.map((t, i) => (
              <button
                key={t.nome}
                onClick={() => setAtual(i)}
                aria-pressed={i === atual}
                className={`px-4 py-3 rounded-lg border text-sm font-semibold text-left cursor-pointer transition-colors ${i === atual ? "bg-[#14306b] border-[#14306b] text-white shadow-md" : "cartao hover:border-[#14306b]"}`}
              >
                {t.nome}
              </button>
            ))}
          </div>

          <p className="apagado mt-5 text-sm leading-relaxed">{tela.texto}</p>
          <p className="apagado mt-2 text-xs">Telas reais com dados de exemplo. Clique na imagem para ampliar.</p>
        </div>

        {/* A largura segue a altura da janela: a foto aparece inteira sem rolar */}
        <a
          href={tela.imagem}
          target="_blank"
          title="Abrir imagem maior"
          className="block w-full mx-auto rounded-xl overflow-hidden border shadow-2xl border-zinc-800 shadow-black/50"
          style={{ maxWidth: "calc((100vh - 140px) * 1.6)" }}
        >
          <Image src={tela.imagem} alt={`Tela do BugCost: ${tela.nome}`} width={1920} height={1200} unoptimized sizes="(max-width: 1024px) 100vw, 900px" className="w-full h-auto" />
        </a>
      </div>
    </section>
  );
}
