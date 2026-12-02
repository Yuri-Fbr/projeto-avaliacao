"use client";

import { useEffect, useState } from "react";
import CursoCard from "../../components/CursoCard";
import ListaRegistros from "../../components/ListaRegistros";

export default function CursosPage() {
  const [cursos, setCursos] = useState(null);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    const controle = new AbortController();

    fetch("http://localhost:3001/cursos", { signal: controle.signal, cache: "no-store" })
      .then((resposta) => {
        if (!resposta.ok) throw new Error("Não foi possível consultar os cursos.");
        return resposta.json();
      })
      .then(setCursos)
      .catch(() => {
        if (!controle.signal.aborted) setErro(true);
      });

    return () => controle.abort();
  }, []);

  return (
    <ListaRegistros titulo="Cursos" tema="cursos" total={cursos?.length} erro={erro}>
      {cursos?.map((curso) => <CursoCard key={curso.id} curso={curso} />)}
    </ListaRegistros>
  );
}
