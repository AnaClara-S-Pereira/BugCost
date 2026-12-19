"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Eye, EyeOff, FileText, History, Lock, Mail, TrendingDown, User } from "lucide-react";
import { cadastrar, entrar } from "../conta";
import Logo from "../Logo";

const VANTAGENS = [
  { Icone: History, texto: "Histórico de todas as suas análises" },
  { Icone: TrendingDown, texto: "Prejuízo somado e minutos fora do ar" },
  { Icone: FileText, texto: "Relatórios antigos para baixar de novo" },
];

const FORCAS = [
  { nome: "Muito curta", cor: "bg-red-600" },
  { nome: "Fraca", cor: "bg-red-600" },
  { nome: "Razoável", cor: "bg-amber-500" },
  { nome: "Boa", cor: "bg-emerald-600" },
  { nome: "Forte", cor: "bg-emerald-600" },
];

// Um ponto para cada critério atendido
function forcaDaSenha(senha: string) {
  if (senha.length < 6) return 0;
  const criterios = [senha.length >= 10, /[A-Z]/.test(senha) && /[a-z]/.test(senha), /\d/.test(senha), /[^\w\s]/.test(senha)];
  return Math.max(1, criterios.filter(Boolean).length);
}

const icone = "apagado pointer-events-none absolute top-1/2 left-3 -translate-y-1/2";

// Login e cadastro na mesma tela
export default function TelaConta() {
  const [cadastro, setCadastro] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [repetida, setRepetida] = useState("");
  const [mostrar, setMostrar] = useState(false);
  const [aviso, setAviso] = useState("");
  const [enviando, setEnviando] = useState(false);
  const router = useRouter();
  const forca = forcaDaSenha(senha);

  function trocarAba(paraCadastro: boolean) {
    setCadastro(paraCadastro);
    setAviso("");
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    if (cadastro && senha !== repetida) return setAviso("As senhas não são iguais.");

    setAviso("");
    setEnviando(true);
    try {
      if (cadastro) await cadastrar(nome, email, senha);
      else await entrar(email, senha);
      router.push("/perfil");
    } catch (error) {
      setAviso((error as Error).message);
      setEnviando(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      {/* Lado da marca */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#0b1a3d] p-12 text-white lg:flex">
        <div className="pointer-events-none absolute inset-0 bg-[url(/fundo-topo.svg)] bg-cover bg-bottom opacity-[0.12] brightness-0 invert" />

        <div className="relative">
          <Logo />
        </div>

        <div className="relative">
          <h2 className="max-w-md text-4xl leading-tight font-bold tracking-tight">Cada minuto fora do ar tem um preço.</h2>
          <ul className="mt-8 space-y-4">
            {VANTAGENS.map(({ Icone, texto }) => (
              <li key={texto} className="flex items-center gap-3">
                <span className="rounded-lg bg-white/10 p-2">
                  <Icone size={18} />
                </span>
                {texto}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative w-full max-w-sm rounded-xl bg-white p-5 text-stone-900 shadow-2xl">
          <p className="text-xs font-bold tracking-wider text-stone-500 uppercase">Exemplo de histórico</p>
          {[
            ["checkout-api.log", "R$ 14.280,00"],
            ["gateway-pix.log", "R$ 3.740,00"],
          ].map(([arquivo, valor]) => (
            <div key={arquivo} className="mt-3 flex justify-between border-t border-stone-200 pt-3 text-sm">
              <span className="font-semibold">{arquivo}</span>
              <span className="font-bold text-red-700">{valor}</span>
            </div>
          ))}
        </div>
      </aside>

      {/* Formulário */}
      <main className="flex flex-col px-4 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Link href="/" className="link-menu flex items-center gap-2">
            <ArrowLeft size={18} />
            Voltar
          </Link>
        </div>

        <div className="m-auto w-full max-w-sm py-8">
          <div className="lg:hidden">
            <Logo />
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight">{cadastro ? "Crie sua conta" : "Bem-vindo de volta"}</h1>
          <p className="apagado mt-2 text-sm">{cadastro ? "Leva menos de um minuto." : "Entre para ver o seu histórico."}</p>

          <div className="mt-6 grid grid-cols-2 rounded-lg p-1 text-sm font-semibold bg-zinc-900">
            {[false, true].map((aba) => (
              <button
                key={String(aba)}
                type="button"
                onClick={() => trocarAba(aba)}
                className={`cursor-pointer rounded-md py-2 ${cadastro === aba ? "shadow-sm bg-zinc-700" : "apagado"}`}
              >
                {aba ? "Criar conta" : "Entrar"}
              </button>
            ))}
          </div>

          <form onSubmit={enviar} className="mt-6 space-y-4">
            {cadastro && (
              <label className="block space-y-1.5 text-sm font-semibold">
                <span>Nome</span>
                <span className="relative block">
                  <User size={17} className={icone} />
                  <input className="campo !pl-10" value={nome} onChange={(e) => setNome(e.target.value)} required maxLength={60} autoComplete="name" placeholder="Seu nome" />
                </span>
              </label>
            )}

            <label className="block space-y-1.5 text-sm font-semibold">
              <span>E-mail</span>
              <span className="relative block">
                <Mail size={17} className={icone} />
                <input className="campo !pl-10" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" placeholder="voce@empresa.com" />
              </span>
            </label>

            <label className="block space-y-1.5 text-sm font-semibold">
              <span>Senha</span>
              <span className="relative block">
                <Lock size={17} className={icone} />
                <input
                  className="campo !px-10"
                  type={mostrar ? "text" : "password"}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  required
                  minLength={6}
                  autoComplete={cadastro ? "new-password" : "current-password"}
                  placeholder="Mínimo de 6 caracteres"
                />
                <button type="button" onClick={() => setMostrar(!mostrar)} aria-label={mostrar ? "Esconder senha" : "Mostrar senha"} className="link-menu absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer">
                  {mostrar ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
            </label>

            {cadastro && (
              <>
                {senha && (
                  <div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4].map((n) => (
                        <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= forca ? FORCAS[forca].cor : "bg-zinc-800"}`} />
                      ))}
                    </div>
                    <p className="apagado mt-1 text-xs">Senha: {FORCAS[forca].nome}</p>
                  </div>
                )}
                <label className="block space-y-1.5 text-sm font-semibold">
                  <span>Repita a senha</span>
                  <span className="relative block">
                    <Lock size={17} className={icone} />
                    <input className="campo !pl-10" type={mostrar ? "text" : "password"} value={repetida} onChange={(e) => setRepetida(e.target.value)} required autoComplete="new-password" />
                  </span>
                </label>
              </>
            )}

            {aviso && (
              <p role="alert" className="rounded-lg border px-3 py-2 text-sm border-amber-500/20 bg-amber-500/10 text-amber-300">
                {aviso}
              </p>
            )}

            <button type="submit" disabled={enviando} className="botao w-full !py-3.5">
              {cadastro ? "Criar minha conta" : "Acessar"}
              <ArrowRight size={18} />
            </button>
          </form>

          <p className="apagado mt-5 text-xs leading-relaxed">
            A conta fica salva somente neste navegador. Não use uma senha que você usa em outros sites.
          </p>
        </div>
      </main>
    </div>
  );
}
