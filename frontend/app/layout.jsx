import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import Navegacao from "../components/Navegacao";
import Tema from "../components/Tema";

export const metadata = {
  title: "Sistema Acadêmico",
  description: "Consulte os alunos, os cursos e os professores.",
};

export default function Layout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <AppRouterCacheProvider>
          <Tema>
            <Navegacao />
            <Box component="main">
              <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 5 } }}>
                {children}
              </Container>
            </Box>
          </Tema>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
