import { FormEvent, useState } from "react";
import { alterarSenha, excluirConta } from "../conta";

// TROCA A SENHA E EXCLUI A CONTA
export default function Seguranca() {
  const [aberto, setAberto] = useState(false);
  const [atual, setAtual] = useState("");
  const [nova, setNova] = useState("");
  const [aviso, setAviso] = useState({ texto: "", ok: false });

  async function trocar(e: FormEvent) {
    e.preventDefault();
    try {
      await alterarSenha(atual, nova);
      setAtual("");
      setNova("");
      setAberto(false);
      setAviso({ texto: "Senha alterada.", ok: true });
    } catch (error) {
      setAviso({ texto: (error as Error).message, ok: false });
    }
  }

  function apagarConta() {
    if (confirm("Excluir a conta e todo o histórico? Não dá para desfazer.")) excluirConta();
  }

  return (
    <section className="cartao flex flex-1 flex-col p-5">
      <h2 className="font-bold">Segurança</h2>
      <p className="apagado mt-2 text-sm">A conta e o histórico ficam salvos somente neste navegador.</p>

      <button
        onClick={() => {
          setAberto(!aberto);
          setAviso({ texto: "", ok: false });
        }}
        className="mt-4 cursor-pointer rounded-lg border border-white/15 py-2 text-sm font-semibold hover:bg-white/10"
      >
        {aberto ? "Cancelar" : "Trocar senha"}
      </button>

      {aberto && (
        <form onSubmit={trocar} className="mt-3 space-y-3">
          <input className="campo" type="password" placeholder="Senha atual" aria-label="Senha atual" value={atual} onChange={(e) => setAtual(e.target.value)} required autoComplete="current-password" />
          <input className="campo" type="password" placeholder="Nova senha" aria-label="Nova senha" value={nova} onChange={(e) => setNova(e.target.value)} required minLength={6} autoComplete="new-password" />
          <button type="submit" className="botao w-full">
            Alterar senha
          </button>
        </form>
      )}
      {aviso.texto && <p role="status" className={`mt-3 text-sm ${aviso.ok ? "text-emerald-400" : "text-amber-300"}`}>{aviso.texto}</p>}

      <button onClick={apagarConta} className="mt-auto w-fit cursor-pointer pt-5 text-sm text-zinc-500 hover:text-red-400">
        Excluir minha conta
      </button>
    </section>
  );
}
