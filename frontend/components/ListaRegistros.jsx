import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function ListaRegistros({ titulo, total, erro, children }) {
  let conteudo;

  if (erro) {
    conteudo = (
      <Alert severity="error">
        Não foi possível carregar os dados. Recarregue a página para tentar novamente.
      </Alert>
    );
  } else if (total === undefined) {
    conteudo = (
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }} role="status">
        <CircularProgress size={20} aria-hidden="true" />
        <Typography sx={{ color: "text.secondary" }}>Carregando dados…</Typography>
      </Stack>
    );
  } else if (total === 0) {
    conteudo = <Alert severity="info" role="status">Nenhum registro encontrado.</Alert>;
  } else {
    conteudo = (
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 17rem), 1fr))",
          gap: 2,
        }}
      >
        {children}
      </Box>
    );
  }

  return (
    <Stack component="section" spacing={3} aria-labelledby="titulo-lista">
      <Typography variant="h1" id="titulo-lista">{titulo}</Typography>
      {conteudo}
    </Stack>
  );
}
