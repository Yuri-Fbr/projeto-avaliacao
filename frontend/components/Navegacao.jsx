"use client";

import AppBar from "@mui/material/AppBar";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import { usePathname } from "next/navigation";
import Link from "./Link";
import { secoes } from "./secoes";

export default function Navegacao() {
  const caminho = usePathname();

  return (
    <AppBar
      position="static"
      color="default"
      elevation={0}
      sx={{ bgcolor: "background.paper", borderBottom: 1, borderColor: "divider" }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          sx={{
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            py: 1.5,
          }}
        >
          <MuiLink
            component={Link}
            href="/"
            aria-label="Sistema Acadêmico, início"
            underline="hover"
            sx={{ color: "text.primary", fontWeight: 700 }}
          >
            Acadêmico
          </MuiLink>
          <Stack
            component="nav"
            aria-label="Navegação principal"
            direction="row"
            sx={{ gap: 0.5, flexWrap: "wrap" }}
          >
            {secoes.map(({ href, titulo }) => {
              const atual = caminho === href;

              return (
                <Button
                  key={href}
                  component={Link}
                  href={href}
                  variant={atual ? "contained" : "text"}
                  aria-current={atual ? "page" : undefined}
                  disableElevation
                >
                  {titulo}
                </Button>
              );
            })}
          </Stack>
        </Stack>
      </Container>
    </AppBar>
  );
}
