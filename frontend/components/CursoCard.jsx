import RegistroCard from "./RegistroCard";

export default function CursoCard({ curso }) {
  return <RegistroCard nome={curso.nome} rotulo="Duração" valor={curso.duracao} />;
}
