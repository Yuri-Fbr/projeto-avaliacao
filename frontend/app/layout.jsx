import Navegacao from "../components/Navegacao";
import "./globals.css";

export const metadata = {
  title: "Sistema Acadêmico",
  description: "Consulte os alunos, os cursos e os professores.",
};

export default function Layout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Navegacao />
        <main className="pagina">{children}</main>
      </body>
    </html>
  );
}
