"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navegacao() {
  const caminho = usePathname();

  return (
    <header className="barra">
      <div className="barra-conteudo">
        <Link className="marca" href="/" aria-label="Sistema Acadêmico, início">
          <span aria-hidden="true">A</span> Acadêmico
        </Link>
        <nav aria-label="Navegação principal">
          <Link href="/alunos" aria-current={caminho === "/alunos" ? "page" : undefined}>Alunos</Link>
          <Link href="/cursos" aria-current={caminho === "/cursos" ? "page" : undefined}>Cursos</Link>
          <Link href="/professores" aria-current={caminho === "/professores" ? "page" : undefined}>Professores</Link>
        </nav>
      </div>
    </header>
  );
}
