import { NextResponse } from "next/server";
import { Mistral } from "@mistralai/mistralai";

const client = new Mistral({ apiKey: process.env.MISTRAL_API_KEY || "" });

// Se um modelo falhar (ex: limite de uso), tenta o próximo
const MODELOS = [
  "mistral-small-latest",
  "ministral-8b-latest",
  "open-mistral-nemo",
];

const PROMPT = `Aja como Engenheiro SRE. Analise o log e retorne APENAS um JSON.
Estime o 'downtimeMinutos' baseando-se no tempo entre o primeiro e último erro.

Regras: todos os campos de texto devem ser uma string simples, em português,
sem objetos, sem listas dentro do texto e sem usar asteriscos ou markdown.

Formato:
{
 "downtimeMinutos": 0,
 "errosEncontrados": 0,
 "explicacao": "Resumo técnico em um parágrafo, falando quanto tempo o sistema ficou fora do ar e o que isso está causando.",
 "listaDeErros": ["Erro 1", "Erro 2"],
 "codigoSugestao": "Código corrigido explicando onde e como resolver, com quebras de linha.",
 "nivelRisco": "Baixo, Moderado ou Alto",
 "impactoDireto": "Impacto no negócio"
}`;

// Converte para texto e tira os asteriscos de markdown
function limparTexto(valor: unknown) {
  const texto = typeof valor === "string" ? valor : JSON.stringify(valor ?? "");
  return texto.replace(/\*/g, "");
}

// No código só sai o negrito: o asterisco sozinho faz parte da sintaxe
function limparNegrito(valor: unknown) {
  const texto = typeof valor === "string" ? valor : JSON.stringify(valor ?? "");
  return texto.replace(/\*\*(\S[^*\n]*?)\*\*/g, "$1");
}

// Envia o log para a IA e devolve o JSON da análise
async function chamarIA(logTexto: string) {
  for (const model of MODELOS) {
    try {
      const resposta = await client.chat.complete({
        model,
        temperature: 0,
        messages: [
          { role: "system", content: PROMPT },
          { role: "user", content: `Log: ${logTexto}` },
        ],
        responseFormat: { type: "json_object" },
      });

      const conteudo = resposta.choices?.[0]?.message?.content;
      return JSON.parse(typeof conteudo === "string" ? conteudo : "{}");
    } catch (error) {
      console.warn(`Modelo ${model} falhou, tentando o próximo:`, (error as Error).message.split("\n")[0]);
    }
  }
  throw new Error("Todos os modelos falharam");
}

// Recebe o log e o faturamento e calcula o prejuízo
export async function POST(request: Request) {
  try {
    const { logTexto, faturamento } = await request.json();

    if (!logTexto) {
      return NextResponse.json({ error: "Log vazio" }, { status: 400 });
    }

    // 43.200 = minutos em um mês de 30 dias
    const valorMinuto = (parseFloat(faturamento) || 0) / 43200;

    const dadosIA = await chamarIA(logTexto);
    const minutos = Number(dadosIA.downtimeMinutos) || 0;
    const prejuizoFinal = (minutos * valorMinuto).toFixed(2);

    return NextResponse.json({
      ...dadosIA,
      explicacao: limparTexto(dadosIA.explicacao),
      impactoDireto: limparTexto(dadosIA.impactoDireto),
      codigoSugestao: limparNegrito(dadosIA.codigoSugestao),
      // A tela quebra se a lista vier em outro formato
      listaDeErros: Array.isArray(dadosIA.listaDeErros)
        ? dadosIA.listaDeErros.map((erro: unknown) =>
            typeof erro === "string" ? erro : JSON.stringify(erro)
          )
        : [],
      prejuizoEstimado: prejuizoFinal,
    });
  } catch (error) {
    console.error("Erro:", error);
    return NextResponse.json({ error: "Falha na análise" }, { status: 500 });
  }
}
