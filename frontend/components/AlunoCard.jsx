export default function AlunoCard({ aluno }) {
  return (
    <article className="registro">
      <h2>{aluno.nome}</h2>
      <dl>
        <dt>Curso</dt>
        <dd>{aluno.curso}</dd>
      </dl>
    </article>
  );
}
