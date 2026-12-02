"use client";

import { useEffect, useState } from "react";
import AlunoCard from "../../components/AlunoCard";
import ListaRegistros from "../../components/ListaRegistros";

export default function AlunosPage() {
  const [alunos, setAlunos] = useState(null);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    const controle = new AbortController();

    fetch("http://localhost:3001/alunos", { signal: controle.signal, cache: "no-store" })
      .then((resposta) => {
        if (!resposta.ok) throw new Error("Não foi possível consultar os alunos.");
        return resposta.json();
      })
      .then(setAlunos)
      .catch(() => {
        if (!controle.signal.aborted) setErro(true);
      });

    return () => controle.abort();
  }, []);

  return (
    <ListaRegistros titulo="Alunos" tema="alunos" total={alunos?.length} erro={erro}>
      {alunos?.map((aluno) => <AlunoCard key={aluno.id} aluno={aluno} />)}
    </ListaRegistros>
  );
}
