// FORMATO DA ANÁLISE E FUNÇÕES DE FORMATAÇÃO
export type Analise = {
  prejuizoEstimado: string;
  downtimeMinutos?: number;
  errosEncontrados: number;
  nivelRisco: string;
  explicacao: string;
  impactoDireto: string;
  listaDeErros?: string[];
  codigoSugestao: string;
  simulado?: boolean;
};

export const MINUTOS_MES = 43200;

export function reais(valor: number | string) {
  const numero = Number(valor) || 0;
  return "R$\u00a0" + numero.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function limparCodigo(codigo?: string) {
  return String(codigo || "").replace(/```\w*/g, "").trim();
}
