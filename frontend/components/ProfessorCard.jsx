export default function ProfessorCard({ professor }) {
  return (
    <article className="registro">
      <h2>{professor.nome}</h2>
      <dl>
        <dt>Área</dt>
        <dd>{professor.area}</dd>
      </dl>
    </article>
  );
}
