"use client";

import Link from "next/link";
import { UserRound } from "lucide-react";
import { useConta } from "./conta";

// Mostra a foto de quem está logado, ou a inicial do nome
export function Avatar({ nome, foto, classe }: { nome: string; foto: string; classe: string }) {
  if (foto) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={foto} alt="" className={`${classe} rounded-full object-cover`} />;
  }
  return (
    <span className={`${classe} flex items-center justify-center rounded-full bg-[#14306b] font-bold text-white`}>
      {nome.charAt(0).toUpperCase()}
    </span>
  );
}

export default function LinkConta() {
  const conta = useConta();

  if (!conta) {
    return (
      <Link href="/conta" className="link-menu flex items-center gap-2">
        <UserRound size={18} />
        Entrar
      </Link>
    );
  }

  return (
    <Link href="/perfil" title="Meu perfil" aria-label="Meu perfil">
      <Avatar nome={conta.nome} foto={conta.foto} classe="size-9 text-sm" />
    </Link>
  );
}
