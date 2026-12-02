import RegistroCard from "./RegistroCard";

export default function AlunoCard({ aluno }) {
  return <RegistroCard nome={aluno.nome} rotulo="Curso" valor={aluno.curso} />;
}
