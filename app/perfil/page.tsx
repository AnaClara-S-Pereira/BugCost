"use client";

import { ChangeEvent, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowLeft, Briefcase, Building2, CalendarDays, Camera, Clock, FileSearch, LogOut, Mail, Plus, TrendingDown } from "lucide-react";
import { atualizarConta, sair, useConta } from "../conta";
import { Avatar } from "../LinkConta";
import { reais } from "../dashboard/tipos";
import Historico from "./Historico";
import MeusDados from "./MeusDados";
import Seguranca from "./Seguranca";
import Logo from "../Logo";

// Corta a foto em quadrado e reduz, para caber no navegador
async function prepararFoto(arquivo: File) {
  const imagem = await createImageBitmap(arquivo);
  const lado = Math.min(imagem.width, imagem.height);
  const tela = document.createElement("canvas");
  tela.width = tela.height = 256;
  tela
    .getContext("2d")!
    .drawImage(imagem, (imagem.width - lado) / 2, (imagem.height - lado) / 2, lado, lado, 0, 0, 256, 256);
  return tela.toDataURL("image/jpeg", 0.85);
}

export default function Perfil() {
  const conta = useConta();
  const router = useRouter();

  useEffect(() => {
    if (conta === null) router.replace("/conta");
  }, [conta, router]);

  if (!conta) return <div className="min-h-screen" />;

  const { analises } = conta;
  const somar = (valor: (a: (typeof analises)[number]) => unknown) => analises.reduce((total, a) => total + (Number(valor(a)) || 0), 0);

  const prejuizos = analises.map((a) => Number(a.dados.prejuizoEstimado) || 0);
  const total = prejuizos.reduce((soma, v) => soma + v, 0);
  const ultima = analises[0];

  const numeros = [
    { nome: "Análises feitas", valor: analises.length, Icone: FileSearch },
    { nome: "Prejuízo somado", valor: reais(total), Icone: TrendingDown },
    { nome: "Minutos fora do ar", valor: somar((a) => a.dados.downtimeMinutos), Icone: Clock },
    { nome: "Erros encontrados", valor: somar((a) => a.dados.errosEncontrados), Icone: AlertTriangle },
  ];

  const resumo = [
    { nome: "Maior prejuízo", valor: ultima ? reais(Math.max(...prejuizos)) : "-" },
    { nome: "Média por análise", valor: ultima ? reais(total / analises.length) : "-" },
    { nome: "Última análise", valor: ultima ? new Date(ultima.data).toLocaleDateString("pt-BR") : "-" },
    { nome: "Análises de risco alto", valor: analises.filter((a) => a.dados.nivelRisco === "Alto").length },
  ];

  const detalhes = [
    { Icone: Mail, texto: conta.email },
    { Icone: Briefcase, texto: conta.cargo },
    { Icone: Building2, texto: conta.empresa },
    { Icone: CalendarDays, texto: `No BugCost desde ${new Date(conta.criadaEm).toLocaleDateString("pt-BR")}` },
  ].filter((d) => d.texto);

  // Volta para o dashboard que estava aberto; se não tinha nenhum, para o início
  function voltar() {
    router.push(sessionStorage.getItem("bugcostPainel") || "/");
  }

  async function trocarFoto(e: ChangeEvent<HTMLInputElement>) {
    const arquivo = e.target.files?.[0];
    e.target.value = "";
    if (!arquivo) return;
    try {
      atualizarConta({ foto: await prepararFoto(arquivo) });
    } catch {
      alert("Não foi possível usar esta imagem.");
    }
  }

  return (
    <div className="flex min-h-screen flex-col gap-5 px-4 py-5 sm:px-8">
      <div className="flex items-center justify-between">
        <button onClick={voltar} className="link-menu flex cursor-pointer items-center gap-2">
          <ArrowLeft size={18} />
          Voltar
        </button>
        <Logo />
      </div>

      <header className="cartao flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
        <label className="relative w-fit shrink-0 cursor-pointer" title="Trocar foto">
          <Avatar nome={conta.nome} foto={conta.foto} classe="size-28 text-4xl" />
          <span className="absolute right-0 bottom-0 rounded-full border border-zinc-700 bg-zinc-800 p-2">
            <Camera size={15} />
          </span>
          <input type="file" accept="image/*" className="sr-only" onChange={trocarFoto} aria-label="Trocar foto" />
        </label>

        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold break-words sm:text-3xl">{conta.nome}</h1>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 apagado text-sm">
            {detalhes.map(({ Icone, texto }) => (
              <span key={texto} className="flex items-center gap-1.5 break-all">
                <Icone size={15} />
                {texto}
              </span>
            ))}
          </div>
          <button onClick={sair} className="mt-3 flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 px-3 py-1.5 text-sm font-semibold text-zinc-300 hover:border-red-500/50 hover:text-red-400">
            <LogOut size={15} />
            Sair da conta
          </button>
        </div>

        <Link href="/enviar" className="botao !px-5 !py-3">
          <Plus size={17} />
          Nova análise
        </Link>
      </header>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {numeros.map(({ nome, valor, Icone }) => (
          <div key={nome} className="cartao p-5">
            <p className="apagado flex items-center gap-2 text-sm">
              <Icone size={17} className="destaque" />
              {nome}
            </p>
            <p className="mt-2 text-2xl font-bold break-words">{valor}</p>
          </div>
        ))}
      </div>

      {/* As duas colunas ocupam o resto da altura da tela */}
      <div className="grid flex-1 gap-5 lg:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-5">
          <Historico analises={analises} />
          {!!ultima?.dados.listaDeErros?.length && (
            <section className="cartao p-5">
              <h2 className="font-bold">Erros da última análise</h2>
              <ul className="apagado mt-3 list-disc space-y-1.5 pl-5 text-sm">
                {ultima.dados.listaDeErros.slice(0, 5).map((erro, i) => (
                  <li key={i} className="break-words">{erro}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <section className="cartao p-5">
            <h2 className="font-bold">Resumo</h2>
            <dl className="mt-2 divide-y divide-white/10">
              {resumo.map(({ nome, valor }) => (
                <div key={nome} className="flex justify-between gap-3 py-2.5 text-sm">
                  <dt className="apagado">{nome}</dt>
                  <dd className="font-semibold">{valor}</dd>
                </div>
              ))}
            </dl>
          </section>
          <MeusDados key={conta.email} conta={conta} />
          <Seguranca />
        </div>
      </div>
    </div>
  );
}
