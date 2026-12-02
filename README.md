# Sistema Acadêmico Simplificado

A API Express mantém alunos, cursos e professores em memória. O frontend Next.js lista os três recursos consultando a API e usa Material UI para os componentes da interface.

## Como rodar

Use Node.js 20.9 ou superior. A partir da pasta `projeto-avaliacao`, abra dois terminais.

**Terminal 1 — backend (`http://localhost:3001`)**

```bash
cd backend
npm install
npm run dev
```

**Terminal 2 — frontend (`http://localhost:3000`)**

```bash
cd frontend
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). Ao reiniciar a API, os três recursos e seus contadores de IDs voltam aos valores iniciais.

## Testes da API no Thunder Client

Com a API recém-iniciada, execute as requisições na ordem da tabela. Para `POST` e `PUT`, selecione **Body → JSON** com `Content-Type: application/json`. As respostas são JSON.

| Método | URL | Corpo JSON | Resultado esperado |
| --- | --- | --- | --- |
| GET | `http://localhost:3001/alunos` | — | `200`, Ana e Carlos com IDs `1` e `2`. |
| GET | `http://localhost:3001/alunos/1` | — | `200`, Ana, Sistemas de Informação. |
| POST | `http://localhost:3001/alunos` | `{"nome":"Marina","curso":"Engenharia de Software"}` | `201`, Marina com ID `3`. |
| GET | `http://localhost:3001/alunos/3` | — | `200`, Marina, Engenharia de Software. |
| PUT | `http://localhost:3001/alunos/3` | `{"nome":"Marina Silva","curso":"ADS"}` | `200`, Marina Silva, ADS, com ID `3`. |
| GET | `http://localhost:3001/alunos/3` | — | `200`, os dados atualizados de Marina Silva. |
| DELETE | `http://localhost:3001/alunos/3` | — | `200`, `{"mensagem":"Aluno excluído.","id":3}`. |
| GET | `http://localhost:3001/alunos/3` | — | `404`, aluno não encontrado. |
| GET | `http://localhost:3001/alunos` | — | `200`, a lista volta a ter só Ana e Carlos. |
| GET | `http://localhost:3001/cursos` | — | `200`, Sistemas de Informação e ADS com IDs `1` e `2`. |
| GET | `http://localhost:3001/cursos/2` | — | `200`, ADS, duração de `2,5 anos`. |
| POST | `http://localhost:3001/cursos` | `{"nome":"Engenharia de Software","duracao":"4 anos"}` | `201`, o novo curso com ID `3`. |
| GET | `http://localhost:3001/cursos/3` | — | `200`, Engenharia de Software, duração de `4 anos`. |
| GET | `http://localhost:3001/professores` | — | `200`, Marcos e Juliana com IDs `1` e `2`. |
| GET | `http://localhost:3001/professores/2` | — | `200`, Juliana, Banco de Dados. |
| POST | `http://localhost:3001/professores` | `{"nome":"Patrícia","area":"Engenharia de Software"}` | `201`, a nova professora com ID `3`. |
| GET | `http://localhost:3001/professores/3` | — | `200`, Patrícia, Engenharia de Software. |
| POST | `http://localhost:3001/alunos` | `{"nome":"Marina"}` | `400`, falta o curso. |
| GET | `http://localhost:3001/alunos/abc` | — | `400`, ID inválido. |

Depois dos cadastros, repita os `GET` de listagem para conferir os novos registros. Para verificar a integração, cadastre um aluno pela API e recarregue [a página de alunos](http://localhost:3000/alunos). O novo card deve aparecer.
