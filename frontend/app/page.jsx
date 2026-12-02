import GroupsOutlined from "@mui/icons-material/GroupsOutlined";
import PersonOutlined from "@mui/icons-material/PersonOutlined";
import SchoolOutlined from "@mui/icons-material/SchoolOutlined";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "../components/Link";
import { secoes } from "../components/secoes";

const icones = {
  "/alunos": PersonOutlined,
  "/cursos": SchoolOutlined,
  "/professores": GroupsOutlined,
};

export default function Home() {
  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h1">Sistema Acadêmico</Typography>
        <Typography sx={{ color: "text.secondary", mt: 1 }}>
          Consulte alunos, cursos e professores.
        </Typography>
      </Box>

      <Box
        component="nav"
        aria-label="Seções do sistema"
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
          gap: 2,
        }}
      >
        {secoes.map(({ href, titulo, descricao }) => {
          const Icone = icones[href];

          return (
            <Card key={href} variant="outlined">
              <CardActionArea component={Link} href={href} sx={{ height: "100%" }}>
                <CardContent>
                  <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
                    <Icone color="primary" />
                    <Typography variant="h2">{titulo}</Typography>
                    <Typography sx={{ color: "text.secondary" }}>{descricao}</Typography>
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          );
        })}
      </Box>
    </Stack>
  );
}
