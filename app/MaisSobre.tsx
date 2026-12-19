import { Check, Code2, LineChart, Minus, Users } from "lucide-react";

// TEXTOS DA COMPARAÇÃO, DO PÚBLICO E DAS DÚVIDAS
const COMPARACAO = [
  { item: "Mostra o erro e a linha do código", comum: true },
  { item: "Explica o problema em português, sem precisar ser dev", comum: false },
  { item: "Calcula o prejuízo em reais a partir do faturamento", comum: false },
  { item: "Sugere o código da correção", comum: false },
  { item: "Guarda o histórico das análises", comum: false },
  { item: "Gera relatório em PDF para a diretoria", comum: false },
];

const PUBLICO = [
  {
    Icone: Code2,
    quem: "Desenvolvimento",
    texto: "Acha a causa sem garimpar o log linha por linha e já sai com um ponto de partida para a correção.",
  },
  {
    Icone: Users,
    quem: "Produto e gestão",
    texto: "Decide o que entra primeiro na fila olhando quanto cada falha custou, e não quem reclamou mais alto.",
  },
  {
    Icone: LineChart,
    quem: "Diretoria",
    texto: "Recebe um número, um nível de risco e um relatório curto. Ajuda a justificar investimento em infraestrutura.",
  },
];

const DUVIDAS = [
  {
    pergunta: "Que tipo de arquivo posso enviar?",
    resposta: "Arquivos de texto .log ou .txt. Para logs muito grandes, envie só o trecho em que a falha aconteceu.",
  },
  {
    pergunta: "Como o prejuízo é calculado?",
    resposta: "O faturamento mensal é dividido por 43.200 minutos (30 dias) e multiplicado pelo tempo fora do ar, estimado pela IA a partir do primeiro e do último erro do log.",
  },
  {
    pergunta: "O número é exato?",
    resposta: "Não, é uma estimativa. A conta considera que a receita é igual em todos os minutos e que as vendas param por completo durante a falha. Use como ordem de grandeza para priorizar.",
  },
  {
    pergunta: "O que acontece com o meu log?",
    resposta: "Ele fica salvo no seu navegador e é enviado para a Mistral AI fazer a análise. O BugCost não tem banco de dados. Antes de enviar, remova senhas, tokens e dados de clientes.",
  },
  {
    pergunta: "Preciso criar uma conta?",
    resposta: "Não. A conta serve para guardar o histórico das análises e fica salva somente no navegador em que foi criada.",
  },
];

const secao = "mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20";

// MOSTRA A COMPARAÇÃO, PARA QUEM É E AS PERGUNTAS FREQUENTES
export default function MaisSobre() {
  return (
    <>
      <section className={secao}>
        <h2 className="titulo-secao">O que muda na prática</h2>
        <div className="cartao mt-8 overflow-hidden">
          <table className="w-full border-collapse text-sm sm:text-base">
            <thead>
              <tr className="apagado border-b text-xs tracking-wider uppercase border-zinc-800">
                <th className="py-4 pl-4 text-left font-semibold">Recurso</th>
                <th className="w-24 px-2 py-4 font-semibold sm:w-44">Leitura do log</th>
                <th className="w-24 bg-[#14306b] px-2 py-4 font-semibold text-white sm:w-44">BugCost</th>
              </tr>
            </thead>
            <tbody>
              {COMPARACAO.map(({ item, comum }) => (
                <tr key={item} className="border-b last:border-0 border-zinc-900">
                  <td className="py-4 pr-3 pl-4">{item}</td>
                  <td className="text-center">
                    {comum ? <Check className="apagado inline h-5 w-5" aria-label="Sim" /> : <Minus className="inline h-4 w-4 text-zinc-700" aria-label="Não" />}
                  </td>
                  <td className="text-center bg-blue-950/30">
                    <Check className="destaque inline h-5 w-5" strokeWidth={3} aria-label="Sim" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="border-y border-blue-500/30 bg-[#0e1a38]">
        <section className={secao}>
          <h2 className="titulo-secao">Para quem é</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PUBLICO.map(({ Icone, quem, texto }) => (
              <div key={quem} className="rounded-2xl border border-blue-400/30 bg-[#14306b] p-7 shadow-xl shadow-black/40">
                <Icone className="h-14 w-14 rounded-xl bg-white p-3 text-[#14306b]" />
                <h3 className="mt-5 text-xl font-bold">{quem}</h3>
                <p className="mt-3 leading-relaxed text-white/85">{texto}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section id="duvidas" className={`${secao} grid gap-10 lg:grid-cols-[1fr_1.7fr]`}>
        <div>
          <h2 className="titulo-secao">Perguntas frequentes</h2>
          <p className="apagado mt-4 leading-relaxed">
            Não achou o que precisava? Escreva para{" "}
            <a href="mailto:pereira.anaclara1303@gmail.com" className="destaque font-semibold underline underline-offset-4">
              pereira.anaclara1303@gmail.com
            </a>
          </p>
        </div>

        <div className="space-y-3">
          {DUVIDAS.map(({ pergunta, resposta }) => (
            <details key={pergunta} className="cartao group px-5">
              <summary className="flex cursor-pointer list-none justify-between gap-4 py-5 font-semibold">
                {pergunta}
                <span className="destaque text-xl leading-none transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="apagado pb-5 text-sm leading-relaxed sm:text-base">{resposta}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
