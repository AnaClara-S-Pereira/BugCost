"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileText, Upload } from "lucide-react";
import LinkConta from "../LinkConta";

const LOG_EXEMPLO = `2026-03-10 14:02:11 ERROR [checkout-api] ConnectionTimeoutException: banco de dados nao respondeu em 30000ms
    at PagamentoService.processar(PagamentoService.java:142)
2026-03-10 14:05:47 ERROR [checkout-api] HikariPool-1 - Connection is not available, request timed out
2026-03-10 14:11:03 ERROR [gateway] HTTP 500 em POST /pagamentos/pix
2026-03-10 14:23:30 ERROR [checkout-api] NullPointerException em PagamentoService.java:158
2026-03-10 14:38:52 ERROR [gateway] HTTP 503 Service Unavailable em POST /pagamentos/cartao
2026-03-10 14:44:09 INFO  [checkout-api] conexao com o banco restabelecida`;

const PASSOS = [
  "Digite o faturamento mensal da empresa",
  "Envie o arquivo de log do erro",
  "Veja o prejuízo e o código para corrigir",
];

export default function Hub() {
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [valor, setValor] = useState("");
  const [aviso, setAviso] = useState("");
  const router = useRouter();

  // Preenche com o último faturamento usado
  useEffect(() => {
    const salvo = localStorage.getItem("bugcostFaturamento");
    // localStorage só existe no navegador, por isso é lido depois da montagem
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (salvo) setValor(salvo);
  }, []);

  function escolher(novo: File | null) {
    if (novo && !/\.(log|txt)$/i.test(novo.name)) return setAviso("Envie um arquivo .log ou .txt");
    setAviso("");
    setArquivo(novo);
  }

  // Para testar o site sem ter um log em mãos
  function usarExemplo() {
    escolher(new File([LOG_EXEMPLO], "exemplo.log", { type: "text/plain" }));
    if (!valor) setValor("50000");
  }

  // Lê o log, salva no navegador e abre o dashboard
  const calcular = (e: FormEvent) => {
    e.preventDefault();
    if (!valor || !arquivo) return setAviso("Preencha o faturamento e escolha o arquivo.");

    const leitor = new FileReader();
    leitor.onload = (evento) => {
      const textoDoLog = evento.target?.result as string;
      if (!textoDoLog.trim()) return setAviso("O arquivo está vazio.");

      try {
        localStorage.setItem("BugcostLogTexto", textoDoLog);
        localStorage.setItem("bugcostFaturamento", valor);
        localStorage.setItem("bugcostArquivo", arquivo.name);
        localStorage.setItem("bugcostAnaliseId", crypto.randomUUID());
      } catch {
        return setAviso("Arquivo grande demais. Envie um trecho menor do log.");
      }
      router.push("/dashboard");
    };
    leitor.readAsText(arquivo);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden font-sans selection:bg-[#1f4693] selection:text-white">
      {/* Vídeo de fundo */}
      <video autoPlay loop muted playsInline className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 block">
        <source src="/FundoCod.mp4" type="video/mp4" />
      </video>

      <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="link-menu flex items-center gap-2">
            <ArrowLeft size={18} />
            Voltar
          </Link>
          <div className="flex items-center gap-4">
            <LinkConta />
          </div>
        </div>

        <div className="grid flex-1 items-center gap-12 py-10 lg:grid-cols-2 lg:gap-20">
          {/* Título e passos */}
          <div>
            <h1 className="text-4xl leading-tight font-bold tracking-tight md:text-5xl">
              Quanto o seu bug <br />
              <span className="destaque">custou?</span>
            </h1>
            <p className="apagado mt-5 max-w-md text-base leading-relaxed md:text-lg">
              Informe o faturamento e envie o log. Em segundos você vê o prejuízo e a correção sugerida.
            </p>

            <ol className="mt-10 space-y-5">
              {PASSOS.map((passo, i) => (
                <li key={passo} className="flex items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#14306b] text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{passo}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Formulário */}
          <div className="cartao w-full max-w-md !rounded-2xl p-6 !shadow-2xl sm:p-8 lg:ml-auto !bg-zinc-900/80">
            <h2 className="mb-6 text-xl font-bold">Avaliação do arquivo</h2>

            <form onSubmit={calcular} className="space-y-6">
              <label className="block space-y-2 text-sm font-semibold">
                <span>Faturamento mensal (R$)</span>
                <input type="number" min="0" step="0.01" className="campo" placeholder="Ex: 50000" value={valor} onChange={(e) => setValor(e.target.value)} />
              </label>

              <div className="space-y-2">
                <span className="text-sm font-semibold">Arquivo de log</span>
                {/* Aceita clique ou arrastar o arquivo */}
                <label
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    escolher(e.dataTransfer.files[0] || null);
                  }}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 transition-colors ${
                    arquivo
                      ? "border-blue-500 bg-blue-500/10"
                      : "border-zinc-700 hover:border-blue-500/50"
                  }`}
                >
                  {arquivo ? <FileText className="destaque mb-2 size-8" /> : <Upload className="apagado mb-2 size-8" />}
                  <span className="line-clamp-2 text-center text-sm font-semibold break-all">
                    {arquivo ? arquivo.name : "Clique ou arraste o arquivo"}
                  </span>
                  <span className="apagado mt-1 text-xs">Arquivos .log ou .txt</span>
                  <input type="file" className="hidden" accept=".log,.txt,text/plain" onChange={(e) => escolher(e.target.files?.[0] || null)} />
                </label>
                <button type="button" onClick={usarExemplo} className="destaque cursor-pointer text-xs font-semibold underline underline-offset-4">
                  Sem um log agora? Testar com um exemplo
                </button>
                <p className="apagado text-xs">O conteúdo é enviado para uma IA. Remova senhas e dados pessoais antes.</p>
              </div>

              {aviso && (
                <p role="alert" className="rounded-lg border px-3 py-2 text-sm border-amber-500/20 bg-amber-500/10 text-amber-300">
                  {aviso}
                </p>
              )}

              <button type="submit" className="botao w-full !py-3.5">
                Analisar prejuízo
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
