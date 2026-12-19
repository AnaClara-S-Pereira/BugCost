import { useMemo, useSyncExternalStore } from "react";
import { Analise } from "./dashboard/tipos";

// Contas guardadas no localStorage: valem só neste navegador
// Para ter login em qualquer aparelho, trocar este arquivo por um banco de dados

export type AnaliseSalva = {
  id: string;
  // Resumo do texto do log: identifica o mesmo log enviado de novo
  chave?: string;
  data: string;
  arquivo: string;
  faturamento: number;
  dados: Analise;
};

export type Conta = {
  nome: string;
  email: string;
  empresa: string;
  cargo: string;
  foto: string;
  criadaEm: string;
  sal: string;
  senha: string;
  analises: AnaliseSalva[];
};

const CONTAS = "bugcostContas";
const SESSAO = "bugcostSessao";
const MUDOU = "bugcost-conta";
const LIMITE_HISTORICO = 200;

function lerContas(): Record<string, Conta> {
  try {
    return JSON.parse(localStorage.getItem(CONTAS) || "{}");
  } catch {
    return {};
  }
}

function gravar(contas: Record<string, Conta>, sessao?: string | null) {
  localStorage.setItem(CONTAS, JSON.stringify(contas));
  if (sessao === null) localStorage.removeItem(SESSAO);
  else if (sessao) localStorage.setItem(SESSAO, sessao);
  window.dispatchEvent(new Event(MUDOU));
}

export function contaAtual(): Conta | null {
  return lerContas()[localStorage.getItem(SESSAO) || ""] ?? null;
}

// A senha é guardada embaralhada (SHA-256 com sal), nunca em texto puro
async function embaralhar(senha: string, sal: string) {
  const bytes = new TextEncoder().encode(sal + senha);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function cadastrar(nome: string, email: string, senha: string) {
  const chave = email.trim().toLowerCase();
  const contas = lerContas();
  if (contas[chave]) throw new Error("Já existe uma conta com este e-mail.");

  const sal = crypto.randomUUID();
  contas[chave] = {
    nome: nome.trim(),
    email: chave,
    empresa: "",
    cargo: "",
    foto: "",
    criadaEm: new Date().toISOString(),
    sal,
    senha: await embaralhar(senha, sal),
    analises: [],
  };
  gravar(contas, chave);
}

export async function entrar(email: string, senha: string) {
  const chave = email.trim().toLowerCase();
  const conta = lerContas()[chave];
  if (!conta || conta.senha !== (await embaralhar(senha, conta.sal))) {
    throw new Error("E-mail ou senha incorretos.");
  }
  gravar(lerContas(), chave);
}

export function sair() {
  gravar(lerContas(), null);
}

export function atualizarConta(mudancas: Partial<Conta>) {
  const conta = contaAtual();
  if (!conta) return;
  const contas = lerContas();
  contas[conta.email] = { ...conta, ...mudancas };
  gravar(contas);
}

export async function alterarSenha(atual: string, nova: string) {
  const conta = contaAtual();
  if (!conta || conta.senha !== (await embaralhar(atual, conta.sal))) {
    throw new Error("A senha atual está errada.");
  }
  atualizarConta({ senha: await embaralhar(nova, conta.sal) });
}

export function excluirConta() {
  const conta = contaAtual();
  if (!conta) return;
  const contas = lerContas();
  delete contas[conta.email];
  gravar(contas, null);
}

export async function chaveDoLog(log: string) {
  return embaralhar(log.replace(/\r/g, "").trim(), "");
}

// O mesmo log conta uma vez só no histórico e nas somas: a análise nova substitui a anterior
export function salvarAnalise(analise: AnaliseSalva) {
  const conta = contaAtual();
  if (!conta) return;
  const outras = conta.analises.filter((a) => a.id !== analise.id && (!analise.chave || a.chave !== analise.chave));
  atualizarConta({ analises: [analise, ...outras].slice(0, LIMITE_HISTORICO) });
}

function assinar(avisar: () => void) {
  window.addEventListener(MUDOU, avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(MUDOU, avisar);
    window.removeEventListener("storage", avisar);
  };
}

// undefined = ainda carregando, null = ninguém logado
export function useConta(): Conta | null | undefined {
  const texto = useSyncExternalStore(
    assinar,
    () => `${localStorage.getItem(SESSAO)}\n${localStorage.getItem(CONTAS)}`,
    () => undefined
  );
  return useMemo(() => (texto === undefined ? undefined : contaAtual()), [texto]);
}
