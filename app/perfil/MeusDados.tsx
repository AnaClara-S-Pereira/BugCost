import { FormEvent, useState } from "react";
import { Pencil } from "lucide-react";
import { Conta, atualizarConta } from "../conta";

// VÊ E EDITA OS DADOS DA CONTA
export default function MeusDados({ conta }: { conta: Conta }) {
  const [editando, setEditando] = useState(false);
  const [form, setForm] = useState({ nome: conta.nome, empresa: conta.empresa, cargo: conta.cargo });

  const campos = [
    { chave: "nome", nome: "Nome" },
    { chave: "empresa", nome: "Empresa" },
    { chave: "cargo", nome: "Cargo" },
  ] as const;

  function editar() {
    setForm({ nome: conta.nome, empresa: conta.empresa, cargo: conta.cargo });
    setEditando(!editando);
  }

  function salvar(e: FormEvent) {
    e.preventDefault();
    atualizarConta(form);
    setEditando(false);
  }

  return (
    <form onSubmit={salvar} className="cartao p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-bold">Meus dados</h2>
        <button type="button" onClick={editar} className="destaque flex cursor-pointer items-center gap-1.5 text-sm font-semibold">
          {!editando && <Pencil size={14} />}
          {editando ? "Cancelar" : "Editar"}
        </button>
      </div>

      <div className="mt-3 divide-y divide-white/10">
        {campos.map(({ chave, nome }) => (
          <label key={chave} className="flex items-center justify-between gap-3 py-2.5 text-sm">
            <span className="apagado w-20 shrink-0">{nome}</span>
            {editando ? (
              <input
                className="campo !py-1.5"
                value={form[chave]}
                maxLength={60}
                required={chave === "nome"}
                onChange={(e) => setForm({ ...form, [chave]: e.target.value })}
              />
            ) : (
              <span className={`min-w-0 text-right break-words ${conta[chave] ? "font-semibold" : "text-zinc-600"}`}>
                {conta[chave] || "Não informado"}
              </span>
            )}
          </label>
        ))}
        <p className="flex justify-between gap-3 py-2.5 text-sm">
          <span className="apagado">E-mail</span>
          <span className="min-w-0 font-semibold break-all">{conta.email}</span>
        </p>
      </div>

      {editando && (
        <button type="submit" className="botao mt-3 w-full">
          Salvar
        </button>
      )}
    </form>
  );
}
