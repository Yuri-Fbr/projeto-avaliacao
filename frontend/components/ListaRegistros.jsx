export default function ListaRegistros({ titulo, tema, total, erro, children }) {
  let conteudo;

  if (erro) {
    conteudo = (
      <p className="estado estado-erro" role="alert">
        Não foi possível carregar os dados. Recarregue a página para tentar novamente.
      </p>
    );
  } else if (total === undefined) {
    conteudo = <p className="estado" role="status">Carregando dados…</p>;
  } else if (total === 0) {
    conteudo = <p className="estado" role="status">Nenhum registro encontrado.</p>;
  } else {
    conteudo = <div className="grade">{children}</div>;
  }

  return (
    <section className={`tema-${tema}`} aria-labelledby="titulo-lista">
      <div className="cabecalho-lista">
        <span className="icone" aria-hidden="true" />
        <h1 id="titulo-lista">{titulo}</h1>
      </div>
      {conteudo}
    </section>
  );
}
