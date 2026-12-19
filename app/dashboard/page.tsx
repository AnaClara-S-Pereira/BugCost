"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  ChevronDown,
  CircleAlert,
  Clock,
  Copy,
  FileText,
  Loader2,
  TrendingDown,
  X,
} from "lucide-react";
import Relatorio from "./Relatorio";
import LinkConta from "../LinkConta";
import { chaveDoLog, contaAtual, salvarAnalise } from "../conta";
import { Analise, MINUTOS_MES, limparCodigo, reais } from "./tipos";
import Logo from "../Logo";

const cartao = "cartao p-6 rounded-lg";
const rotulo = "apagado mb-3 flex items-center gap-2 text-sm font-bold";
const tituloTexto = "mb-4 text-sm font-bold italic text-blue-400";
const texto = "text-base leading-relaxed text-zinc-300";

export default function Dashboard() {
  const [dadosIA, setDadosIA] = useState<Analise | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [painelAberto, setPainelAberto] = useState(false);
  const [relatorioAberto, setRelatorioAberto] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [faturamento, setFaturamento] = useState(0);

  // Envia o log salvo para a API
  // Se a API falhar, mostra um exemplo com aviso
  useEffect(() => {
    async function analisarDados() {
      // O perfil usa este endereço no botão de voltar
      sessionStorage.setItem("bugcostPainel", "/dashboard" + window.location.search);

      // Análise aberta pelo histórico do perfil: não chama a API de novo
      const id = new URLSearchParams(window.location.search).get("salva");
      const salva = contaAtual()?.analises.find((a) => a.id === id);
      if (salva) {
        setFaturamento(salva.faturamento);
        setDadosIA(salva.dados);
        setCarregando(false);
        return;
      }

      const log = localStorage.getItem("BugcostLogTexto");
      const valorSalvo = localStorage.getItem("bugcostFaturamento");

      if (!log || !valorSalvo) {
        window.location.href = "/";
        return;
      }
      setFaturamento(parseFloat(valorSalvo) || 0);

      // Entra no histórico de quem está logado
      async function guardarNoHistorico(dados: Analise) {
        if (!contaAtual()) return;
        try {
          salvarAnalise({
            id: analiseId || crypto.randomUUID(),
            chave: await chaveDoLog(log!),
            data: new Date().toISOString(),
            arquivo: localStorage.getItem("bugcostArquivo") || "log",
            faturamento: parseFloat(valorSalvo!) || 0,
            dados,
          });
          sessionStorage.setItem("bugcostResultado", JSON.stringify({ id: analiseId, dados, salvo: true }));
        } catch (error) {
          console.error("Histórico não salvo:", error);
        }
      }

      // Voltando para a mesma análise: mostra o resultado guardado, sem chamar a IA
      const analiseId = localStorage.getItem("bugcostAnaliseId");
      const guardado = JSON.parse(sessionStorage.getItem("bugcostResultado") || "null");
      if (analiseId && guardado?.id === analiseId) {
        setDadosIA(guardado.dados);
        setCarregando(false);
        // Análise feita antes de entrar na conta
        if (!guardado.salvo) await guardarNoHistorico(guardado.dados);
        return;
      }

      try {
        const resposta = await fetch("/api/analisar", {
          method: "POST",
          body: JSON.stringify({ logTexto: log, faturamento: valorSalvo }),
        });

        const resultado = await resposta.json();
        if (!resposta.ok) throw new Error("Erro");

        setDadosIA(resultado);
        sessionStorage.setItem("bugcostResultado", JSON.stringify({ id: analiseId, dados: resultado }));
        await guardarNoHistorico(resultado);
      } catch {
        setErro("AVISO: A API ESTÁ EM REPOUSO, MOSTRANDO DADOS SIMULADOS.");
        setDadosIA({
          simulado: true,
          downtimeMinutos: 15,
          prejuizoEstimado: ((15 * (parseFloat(valorSalvo) || 0)) / MINUTOS_MES).toFixed(2),
          errosEncontrados: 3,
          nivelRisco: "Alto",
          impactoDireto: "Instabilidade no Checkout",
          explicacao: "Simulação: detectados múltiplos timeouts na camada de banco de dados.",
          listaDeErros: ["Erro na sintaxe", "Código duplicado", "Chave faltando"],
          codigoSugestao: "// CORREÇÃO DE TIMEOUT\nconst db = await connect({ timeout: 5000 });",
        });
      } finally {
        setCarregando(false);
      }
    }
    analisarDados();
  }, []);

  async function copiarCodigo() {
    await navigator.clipboard.writeText(limparCodigo(dadosIA?.codigoSugestao));
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  }

  // Carregando enquanto a IA analisa
  if (carregando) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#040a1c]">
        <Loader2 className="destaque mb-4 size-12 animate-spin" />
        <p className="font-bold tracking-widest">AGUARDE...</p>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen overflow-x-hidden font-sans bg-zinc-950">
      {/* Conteúdo principal */}
      <main className={`w-full p-4 transition-all duration-500 md:p-8 ${painelAberto ? "lg:mr-[33%]" : ""}`}>
        {erro && (
          <div className="mx-auto mb-6 flex max-w-6xl items-center justify-between gap-4 rounded-lg border p-4 border-amber-500/20 bg-amber-500/10">
            <p className="text-xs font-semibold text-amber-200">{erro}</p>
            <button onClick={() => setErro(null)} className="cursor-pointer rounded-lg bg-amber-500/20 px-3 py-1 text-xs font-bold">
              OK
            </button>
          </div>
        )}

        <div className="mx-auto max-w-6xl space-y-4">
          <header className="flex items-center justify-between border-b pb-6 border-white/10">
            <Logo />
            <div className="flex items-center gap-3 sm:gap-4">
              <button onClick={() => setRelatorioAberto(true)} className="botao">
                <FileText size={16} />
                <span className="hidden sm:inline">Ver relatório</span>
              </button>
              <button
                onClick={() => (window.location.href = "/enviar")}
                aria-label="Analisar outro log"
                title="Analisar outro log"
                className="link-menu cursor-pointer p-1"
              >
                <ArrowLeft />
              </button>
              <LinkConta />
            </div>
          </header>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div className="p-6 text-white rounded-lg border border-white/10 bg-white/5 shadow-none">
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-red-500 opacity-100">
                <TrendingDown size={18} /> PREJUÍZO
              </div>
              <p className="text-3xl font-bold break-words md:text-4xl">{reais(dadosIA?.prejuizoEstimado ?? 0)}</p>
            </div>

            <button
              onClick={() => setPainelAberto(!painelAberto)}
              className={`${cartao} cursor-pointer text-left border-blue-500/40 hover:border-blue-400`}
            >
              <span className={`${rotulo} text-amber-400`}>
                <AlertTriangle size={18} /> ERROS
              </span>
              <span className="flex items-center gap-2 text-4xl font-bold">
                {dadosIA?.errosEncontrados}
                <ChevronDown className={`transition-transform ${painelAberto ? "rotate-180" : ""}`} />
              </span>
              <span className="destaque mt-2 block text-xs font-semibold underline-offset-4 text-blue-400 no-underline">
                Clique para ver os erros e a correção
              </span>
            </button>

            <div className={cartao}>
              <div className={`${rotulo} text-sky-400`}>
                <Clock size={18} /> FORA DO AR
              </div>
              <p className="text-4xl font-bold">
                {dadosIA?.downtimeMinutos ?? "-"}
                <span className="apagado text-base font-medium"> min</span>
              </p>
            </div>

            <div className={cartao}>
              <div className={`${rotulo} text-orange-400`}>
                <CircleAlert size={18} /> RISCO
              </div>
              <p className="text-4xl font-bold">
                {dadosIA?.nivelRisco}
              </p>
            </div>
          </div>

          <div className={cartao}>
            <h2 className={tituloTexto}>RESUMO DOS ERROS:</h2>
            <p className={texto}>{dadosIA?.explicacao}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className={cartao}>
              <h2 className={tituloTexto}>IMPACTO NO NEGÓCIO:</h2>
              <p className={texto}>{dadosIA?.impactoDireto}</p>
            </div>

            <div className={cartao}>
              <h2 className={tituloTexto}>COMO O PREJUÍZO FOI CALCULADO:</h2>
              <p className={texto}>
                Faturamento de {reais(faturamento)} por mês, ou seja, {reais(faturamento / MINUTOS_MES)} por minuto.
                Multiplicado por {dadosIA?.downtimeMinutos ?? 0} minutos fora do ar.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Painel lateral: erros e correção */}
      <aside
        className={`fixed top-0 right-0 z-50 flex h-full flex-col border-l shadow-2xl transition-all duration-500 border-white/10 bg-[#0a0f1a] ${painelAberto ? "w-[85%] translate-x-0 md:w-[40%] lg:w-1/3" : "w-0 translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b p-6 border-white/5">
          <h3 className="text-sm font-bold tracking-wider uppercase">ANÁLISE</h3>
          <button onClick={() => setPainelAberto(false)} aria-label="Fechar" className="link-menu cursor-pointer">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto p-4 bg-[#0d1321]">
          {dadosIA?.listaDeErros?.map((item, i) => (
            <div key={i} className="apagado flex gap-3 rounded-lg border p-3 font-mono text-xs border-transparent bg-white/[0.02]">
              <span className="font-bold text-zinc-600">{i + 1}.</span> {item}
            </div>
          ))}
        </div>

        <div className="h-3/6 overflow-auto border-t p-4 border-white/10 bg-[#05070a]">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase text-green-500">CORREÇÃO</span>
            <button onClick={copiarCodigo} className="link-menu flex cursor-pointer items-center gap-1 !text-xs">
              {copiado ? <Check size={13} /> : <Copy size={13} />}
              {copiado ? "Copiado" : "Copiar"}
            </button>
          </div>
          <pre className="rounded-lg p-3 font-mono text-[11px] leading-relaxed break-words whitespace-pre-wrap border border-zinc-800 bg-zinc-950 text-blue-300">
            {limparCodigo(dadosIA?.codigoSugestao)}
          </pre>
        </div>
      </aside>

      {painelAberto && <div onClick={() => setPainelAberto(false)} className="fixed inset-0 z-40 bg-black/30 lg:hidden" />}

      {/* Relatório em PDF */}
      {relatorioAberto && dadosIA && (
        <Relatorio dados={dadosIA} faturamento={faturamento} fechar={() => setRelatorioAberto(false)} />
      )}
    </div>
  );
}
