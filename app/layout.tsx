import type { Metadata } from "next";
import "./estilos.css";

// TÍTULO, ÍCONE E ESTRUTURA DE TODAS AS PÁGINAS
export const metadata: Metadata = {
  title: "BugCost",
  description: "Traduza erros técnicos em prejuízo real",
  icons: {
    icon: "/icone.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-br" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
