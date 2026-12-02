"use client";

import { useEffect, useState } from "react";
import ListaRegistros from "../../components/ListaRegistros";
import ProfessorCard from "../../components/ProfessorCard";

export default function ProfessoresPage() {
  const [professores, setProfessores] = useState(null);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    const controle = new AbortController();

    fetch("http://localhost:3001/professores", { signal: controle.signal, cache: "no-store" })
      .then((resposta) => {
        if (!resposta.ok) throw new Error("Não foi possível consultar os professores.");
        return resposta.json();
      })
      .then(setProfessores)
      .catch(() => {
        if (!controle.signal.aborted) setErro(true);
      });

    return () => controle.abort();
  }, []);

  return (
    <ListaRegistros titulo="Professores" tema="professores" total={professores?.length} erro={erro}>
      {professores?.map((professor) => <ProfessorCard key={professor.id} professor={professor} />)}
    </ListaRegistros>
  );
}
