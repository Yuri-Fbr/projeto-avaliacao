import cors from "cors";
import express from "express";

const app = express();
const porta = 3001;

app.use(cors());
app.use(express.json());

const alunos = [
  { id: 1, nome: "Ana", curso: "Sistemas de Informação" },
  { id: 2, nome: "Carlos", curso: "ADS" },
];

const cursos = [
  { id: 1, nome: "Sistemas de Informação", duracao: "4 anos" },
  { id: 2, nome: "ADS", duracao: "2,5 anos" },
];

const professores = [
  { id: 1, nome: "Marcos", area: "Desenvolvimento Web" },
  { id: 2, nome: "Juliana", area: "Banco de Dados" },
];

let proximoIdAluno = 3;
let proximoIdCurso = 3;
let proximoIdProfessor = 3;

function idValido(id) {
  return Number.isSafeInteger(id) && id > 0;
}

function textoValido(valor) {
  return typeof valor === "string" && valor.trim().length > 0;
}

app.get("/alunos", (req, res) => {
  res.json(alunos);
});

app.get("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!idValido(id)) {
    return res.status(400).json({ erro: "Informe um ID inteiro positivo." });
  }

  const aluno = alunos.find((registro) => registro.id === id);
  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado." });
  }

  res.json(aluno);
});

app.post("/alunos", (req, res) => {
  const { nome, curso } = req.body ?? {};
  if (!textoValido(nome) || !textoValido(curso)) {
    return res.status(400).json({ erro: "Informe o nome e o curso do aluno." });
  }

  const aluno = { id: proximoIdAluno++, nome: nome.trim(), curso: curso.trim() };
  alunos.push(aluno);
  res.status(201).json(aluno);
});

app.put("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!idValido(id)) {
    return res.status(400).json({ erro: "Informe um ID inteiro positivo." });
  }

  const aluno = alunos.find((registro) => registro.id === id);
  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado." });
  }

  const { nome, curso } = req.body ?? {};
  if (!textoValido(nome) || !textoValido(curso)) {
    return res.status(400).json({ erro: "Informe o nome e o curso do aluno." });
  }

  aluno.nome = nome.trim();
  aluno.curso = curso.trim();
  res.json(aluno);
});

app.delete("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!idValido(id)) {
    return res.status(400).json({ erro: "Informe um ID inteiro positivo." });
  }

  const indice = alunos.findIndex((registro) => registro.id === id);
  if (indice === -1) {
    return res.status(404).json({ erro: "Aluno não encontrado." });
  }

  alunos.splice(indice, 1);
  res.json({ mensagem: "Aluno excluído.", id });
});

app.get("/cursos", (req, res) => {
  res.json(cursos);
});

app.get("/cursos/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!idValido(id)) {
    return res.status(400).json({ erro: "Informe um ID inteiro positivo." });
  }

  const curso = cursos.find((registro) => registro.id === id);
  if (!curso) {
    return res.status(404).json({ erro: "Curso não encontrado." });
  }

  res.json(curso);
});

app.post("/cursos", (req, res) => {
  const { nome, duracao } = req.body ?? {};
  if (!textoValido(nome) || !textoValido(duracao)) {
    return res.status(400).json({ erro: "Informe o nome e a duração do curso." });
  }

  const curso = { id: proximoIdCurso++, nome: nome.trim(), duracao: duracao.trim() };
  cursos.push(curso);
  res.status(201).json(curso);
});

app.get("/professores", (req, res) => {
  res.json(professores);
});

app.get("/professores/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!idValido(id)) {
    return res.status(400).json({ erro: "Informe um ID inteiro positivo." });
  }

  const professor = professores.find((registro) => registro.id === id);
  if (!professor) {
    return res.status(404).json({ erro: "Professor não encontrado." });
  }

  res.json(professor);
});

app.post("/professores", (req, res) => {
  const { nome, area } = req.body ?? {};
  if (!textoValido(nome) || !textoValido(area)) {
    return res.status(400).json({ erro: "Informe o nome e a área do professor." });
  }

  const professor = { id: proximoIdProfessor++, nome: nome.trim(), area: area.trim() };
  professores.push(professor);
  res.status(201).json(professor);
});

app.use((req, res) => {
  res.status(404).json({ erro: "Rota não encontrada." });
});

app.use((erro, req, res, next) => {
  if (erro.type === "entity.parse.failed") {
    return res.status(400).json({ erro: "O corpo da requisição tem JSON inválido." });
  }

  if (erro.status >= 400 && erro.status < 500) {
    return res.status(erro.status).json({ erro: "Requisição inválida." });
  }

  console.error(erro);
  res.status(500).json({ erro: "Erro interno do servidor." });
});

app.listen(porta, () => {
  console.log(`API do Sistema Acadêmico em http://localhost:${porta}`);
});
