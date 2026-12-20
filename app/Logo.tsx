import Image from "next/image";
import Link from "next/link";

// LOGO COM O NOME, NO TOPO DAS TELAS
export default function Logo({ compacto = false }: { compacto?: boolean }) {
  return (
    <Link href="/" title="Página inicial" className="flex w-fit items-center gap-3">
      <Image src="/logo.png" alt="" width={44} height={44} unoptimized className="size-11 rounded-full" />
      <span className={`text-xl font-bold tracking-tight text-white sm:text-2xl ${compacto ? "hidden sm:inline" : ""}`}>
        Bug<span className="destaque">Cost</span>
      </span>
    </Link>
  );
}
