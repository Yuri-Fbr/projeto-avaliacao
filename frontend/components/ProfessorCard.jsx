import RegistroCard from "./RegistroCard";

export default function ProfessorCard({ professor }) {
  return <RegistroCard nome={professor.nome} rotulo="Área" valor={professor.area} />;
}
