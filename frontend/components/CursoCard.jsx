export default function CursoCard({ curso }) {
  return (
    <article className="registro">
      <h2>{curso.nome}</h2>
      <dl>
        <dt>Duração</dt>
        <dd>{curso.duracao}</dd>
      </dl>
    </article>
  );
}
