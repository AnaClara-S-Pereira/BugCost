"use client";

import { ArrowRight, BookOpenCheck, DollarSign, Mail, SearchCheck, Terminal } from "lucide-react";
import Link from "next/link";
import Previa from "./Previa";
import MaisSobre from "./MaisSobre";
import LinkConta from "./LinkConta";
import Logo from "./Logo";

const MENU = [
  ["#painel", "Painel"],
  ["#como-funciona", "Como funciona"],
  ["#diferencial", "Diferencial"],
  ["#duvidas", "Dúvidas"],
];

const BENEFICIOS = [
  {
    Icone: SearchCheck,
    titulo: "Encontre o erro sem complicação",
    texto: "Não perca tempo lendo milhares de linhas de log. A gente aponta exatamente onde o código quebrou e o que causou o problema.",
    exemplo: "PagamentoService.java:142",
  },
  {
    Icone: DollarSign,
    titulo: "Saiba quanto dinheiro você perdeu",
    texto: "Calculamos o prejuízo em reais cruzando os minutos que o sistema ficou fora do ar com o quanto a sua empresa fatura.",
    exemplo: "42 min × R$ 340,00 = R$ 14.280,00",
  },
  {
    Icone: BookOpenCheck,
    titulo: "Receba o código pronto pra arrumar",
    texto: "Além de mostrar o erro e o prejuízo, geramos a solução pronta para você copiar, colar e resolver o problema na hora.",
    exemplo: "connect({ timeout: 5000 })",
  },
];

const secao = "mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20";
const titulo = "titulo-secao";
const paragrafo = "apagado max-w-3xl text-sm leading-relaxed sm:text-base";
const faixa = "border-y border-blue-500/30 bg-[#0e1a38]";

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden font-sans antialiased selection:bg-[#1f4693] selection:text-white">
      {/* Menu */}
      <nav className="fixed top-0 left-0 z-50 w-full border-b backdrop-blur-xl border-zinc-700/50 bg-zinc-900/70">
        <div className="flex items-center justify-between px-4 py-4 sm:px-10">
          <Logo />

          <div className="flex items-center gap-3 sm:gap-6">
            {MENU.map(([destino, nome]) => (
              <a key={destino} href={destino} className="link-menu hidden lg:block">
                {nome}
              </a>
            ))}
            <Link href="/enviar" className="botao !rounded-full !px-5 !py-2.5">
              Analisar Logs
              <ArrowRight className="h-4 w-4" />
            </Link>
            <LinkConta />
          </div>
        </div>
      </nav>

      {/* Topo com vídeo de fundo */}
      <header className="relative overflow-hidden border-b pt-28 pb-16 sm:pt-32 sm:pb-24 border-zinc-900">
        <video autoPlay loop muted playsInline className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-20 block">
          <source src="/header.mp4" type="video/mp4" />
        </video>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl leading-[1.08] font-bold tracking-tighter sm:text-5xl xl:text-6xl">
              Descubra o impacto financeiro dos bugs no <span className="destaque">seu negócio.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed md:text-lg text-zinc-400">
              Converta logs de erro em métricas de prejuízo real. Saiba exatamente quanto cada falha custa por minuto e receba soluções prontas para produção.
            </p>
            <Link href="/enviar" className="botao mt-8 !rounded-full !px-8 !py-4 !text-base">
              Calcular Prejuízo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main>
        <Previa />

        {/* Cards de benefícios */}
        <div className={faixa}>
          <section className={secao}>
            <h2 className={titulo}>O que o BugCost faz por você</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
            {BENEFICIOS.map(({ Icone, titulo, texto, exemplo }) => (
              <div key={titulo} className="cartao flex flex-col p-6 sm:p-8 !shadow-none">
                <Icone className="mb-5 h-12 w-12 rounded-xl bg-[#14306b] p-3 text-white" />
                <h3 className="mb-3 text-lg font-bold sm:text-xl">{titulo}</h3>
                <p className="apagado text-sm leading-relaxed sm:text-base">{texto}</p>
                <p className="apagado mt-auto pt-5 font-mono text-[11px] font-semibold sm:text-xs">{exemplo}</p>
              </div>
            ))}
            </div>
          </section>
        </div>

        {/* Como funciona, com exemplo */}
        <section id="como-funciona" className={`${secao} grid items-center gap-10 lg:grid-cols-2`}>
          <div className="space-y-4">
            <h2 className={titulo}>Como funciona a plataforma?</h2>
            <p className={paragrafo}>
              O BugCost cruza a taxa de erro e a duração da instabilidade com a receita estimada por minuto da sua operação. O resultado é um indicador claro para tomada de decisão técnica e executiva.
            </p>
            <p className={paragrafo}>
              Insira os dados do seu ecossistema, faça o upload dos logs e receba um relatório completo com priorização de severidade e código para correção imediata.
            </p>
          </div>

          <div className="cartao space-y-3 p-4 font-mono text-xs sm:p-6 !shadow-none">
            <div className="apagado flex items-center gap-2 border-b pb-3 border-zinc-800">
              <Terminal className="destaque h-4 w-4" />
              <span>Monitoramento de Falhas em Tempo Real</span>
            </div>
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
              <p className="font-semibold text-red-400">[ERRO 500] Falha no gateway de pagamento</p>
              <span className="w-fit rounded bg-red-700 px-2 py-0.5 text-[10px] text-white">Crítico</span>
            </div>
            <p className="apagado">Origem: API de Checkout (PIX/Cartão)</p>
            <p className="apagado">Tempo de inatividade: 42 minutos</p>
            <div className="flex flex-col justify-between gap-1 rounded border p-3 sm:flex-row sm:items-center border-red-900/50 bg-red-950/40">
              <span>Perda estimada no período:</span>
              <span className="text-sm font-bold text-red-400">R$ 14.280,00</span>
            </div>
            <p className="destaque">✓ Solução sugerida pronta para aplicação</p>
          </div>
        </section>

        {/* Comparação com ferramenta comum */}
        <div className={faixa}>
          <section id="diferencial" className={secao}>
            <div className="space-y-4">
              <h2 className={titulo}>Por que usar o BugCost?</h2>
              <p className={paragrafo}>
                Outras ferramentas mostram apenas erros em código que só desenvolvedores entendem. O BugCost vai além: traduzimos esses erros em reais para que todo mundo na empresa entenda a gravidade do problema.
              </p>
              <p className={paragrafo}>
                Assim, sua equipe sabe exatamente qual bug arrumar primeiro, focando no que realmente está fazendo a empresa perder dinheiro.
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="cartao space-y-3 p-5">
                <span className="apagado block text-[11px] font-semibold tracking-wider uppercase">Ferramenta Tradicional</span>
                <div className="apagado rounded border p-3 font-mono text-[11px] break-all border-zinc-800 bg-zinc-900">
                  NullPointerException em PagamentoService.java:142
                </div>
                <p className="apagado text-xs">Apenas mostra onde o código travou, deixando você no escuro sobre o prejuízo real.</p>
              </div>

              <div className="space-y-3 rounded-xl bg-[#14306b] p-5 text-white shadow-xl">
                <span className="block text-[11px] font-semibold tracking-wider uppercase opacity-80">Visão BugCost</span>
                <div className="rounded bg-white p-3">
                  <span className="block text-[10px] font-semibold text-stone-600">Prejuízo em Tempo Real</span>
                  <span className="text-base font-bold text-red-700">- R$ 340,00 por minuto</span>
                </div>
                <p className="text-xs opacity-80">Traduz o erro técnico em custo real para acelerar a tomada de decisão.</p>
              </div>
            </div>
          </section>
        </div>

        <MaisSobre />
      </main>

      {/* Rodapé com a chamada final */}
      <footer className="px-4 text-white sm:px-6 border-t border-zinc-800 bg-zinc-950">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 py-14 md:flex-row md:items-center">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">Tem um log parado aí?</h2>
              <p className="mt-3 text-white/75">Envie o arquivo, ou teste com o exemplo, e veja quanto a falha custou.</p>
            </div>
            <Link href="/enviar" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-[#0b1a3d] transition-colors hover:bg-stone-200">
              Analisar um log
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 py-8 text-xs text-white/70 sm:flex-row">
            <p>© 2026 BugCost. Todos os direitos reservados. Desenvolvido por Ana Clara Pereira.</p>
            <div className="flex items-center gap-6">
              <a href="https://www.linkedin.com/in/ana-pereira-dev/" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                LinkedIn
              </a>
              <a href="https://github.com/AnaClara-S-Pereira" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                GitHub
              </a>
              <a href="mailto:pereira.anaclara1303@gmail.com" className="inline-flex items-center gap-2 hover:text-white">
                <Mail className="h-3.5 w-3.5" />
                Contato
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
