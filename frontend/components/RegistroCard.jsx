import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

export default function RegistroCard({ nome, rotulo, valor }) {
  return (
    <Card component="article" variant="outlined">
      <CardContent sx={{ overflowWrap: "anywhere" }}>
        <Typography variant="h2">{nome}</Typography>
        <Box component="dl" sx={{ m: 0, mt: 1.5 }}>
          <Typography component="dt" variant="body2" sx={{ color: "text.secondary" }}>
            {rotulo}
          </Typography>
          <Typography component="dd" sx={{ m: 0, mt: 0.25 }}>
            {valor}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
