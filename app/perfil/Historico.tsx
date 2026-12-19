import Link from "next/link";
import { FileText, Trash2 } from "lucide-react";
import { AnaliseSalva, atualizarConta } from "../conta";
import { reais } from "../dashboard/tipos";

const CORES_RISCO: Record<string, string> = {
  Alto: "text-red-400",
  Moderado: "text-amber-400",
  Baixo: "text-emerald-400",
};

export default function Historico({ analises }: { analises: AnaliseSalva[] }) {
  function apagar(id: string) {
    if (confirm("Apagar esta análise do histórico?")) {
      atualizarConta({ analises: analises.filter((a) => a.id !== id) });
    }
  }

  return (
    <section className="cartao flex flex-1 flex-col p-5">
      <h2 className="font-bold">Histórico</h2>

      {analises.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
          <FileText size={36} className="text-zinc-600" />
          <p className="mt-4 text-lg font-bold">Nenhuma análise ainda</p>
          <p className="apagado mt-1 text-sm">Envie um log para ver os seus números aqui.</p>
          <Link href="/enviar" className="botao mt-5">
            Analisar um log
          </Link>
        </div>
      ) : (
          <ul className="mt-4 space-y-2">
            {analises.map((a) => (
              <li key={a.id} className="flex items-center gap-2 rounded-lg border border-white/10 p-3 hover:border-blue-500/60">
                <a href={`/dashboard?salva=${a.id}`} className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="hidden rounded-lg bg-white/5 p-2.5 text-zinc-400 sm:block">
                    <FileText size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{a.arquivo}</span>
                    <span className="apagado block text-xs">
                      {new Date(a.data).toLocaleDateString("pt-BR")} • {a.dados.downtimeMinutos ?? "-"} min
                    </span>
                  </span>
                  <span className="text-right">
                    <span className="block font-bold">{reais(a.dados.prejuizoEstimado)}</span>
                    <span className={`text-xs font-semibold ${CORES_RISCO[a.dados.nivelRisco] ?? ""}`}>
                      Risco {a.dados.nivelRisco}
                    </span>
                  </span>
                </a>
                <button onClick={() => apagar(a.id)} aria-label={`Apagar ${a.arquivo}`} className="cursor-pointer p-1.5 text-zinc-500 hover:text-red-400">
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
      )}
    </section>
  );
}
