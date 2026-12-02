import Link from "next/link";

const secoes = [
  { rota: "alunos", titulo: "Alunos", descricao: "Consulte os alunos e seus cursos." },
  { rota: "cursos", titulo: "Cursos", descricao: "Veja os cursos e suas durações." },
  { rota: "professores", titulo: "Professores", descricao: "Confira as áreas de atuação." },
];

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="titulo-home">
        <div className="hero-grafismo" aria-hidden="true" />
        <div className="hero-texto">
          <h1 id="titulo-home">Sistema Acadêmico</h1>
          <p>Consulte alunos, cursos e professores.</p>
        </div>
      </section>

      <nav className="grade atalhos" aria-label="Seções do sistema">
        {secoes.map(({ rota, titulo, descricao }) => (
          <Link key={rota} href={`/${rota}`} className={`atalho tema-${rota}`}>
            <span className="icone" aria-hidden="true" />
            <h2>{titulo}</h2>
            <p>{descricao}</p>
          </Link>
        ))}
      </nav>
    </>
  );
}
