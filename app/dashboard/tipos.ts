// Formato da resposta de /api/analisar
export type Analise = {
  prejuizoEstimado: string;
  downtimeMinutos?: number;
  errosEncontrados: number;
  nivelRisco: string;
  explicacao: string;
  impactoDireto: string;
  listaDeErros?: string[];
  codigoSugestao: string;
  // Marcado quando a API falha e a tela usa o exemplo
  simulado?: boolean;
};

// 30 dias * 24h * 60min
export const MINUTOS_MES = 43200;

// 14280 vira "R$ 14.280,00"
export function reais(valor: number | string) {
  const numero = Number(valor) || 0;
  return "R$ " + numero.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Remove as cercas ``` para o código aparecer limpo
export function limparCodigo(codigo?: string) {
  return String(codigo || "").replace(/```\w*/g, "").trim();
}
