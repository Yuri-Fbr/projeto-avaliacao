"use client";

import CssBaseline from "@mui/material/CssBaseline";
import { createTheme, ThemeProvider } from "@mui/material/styles";

const tema = createTheme({
  palette: {
    primary: { main: "#23578F" },
    background: { default: "#F5F7FA" },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: "system-ui, sans-serif",
    h1: { fontSize: "2rem", fontWeight: 700, lineHeight: 1.25 },
    h2: { fontSize: "1.125rem", fontWeight: 600, lineHeight: 1.4 },
    button: { textTransform: "none" },
  },
});

export default function Tema({ children }) {
  return (
    <ThemeProvider theme={tema}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
