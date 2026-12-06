# Projeto API Rodrigo — API REST Escola (Entidade: Aluno)

API REST desenvolvida em Node.js, TypeScript, Express e MongoDB Atlas (Mongoose) para gerenciamento de registros escolares da entidade **Aluno**.

## Integrante
- Rodrigo Souto Viana Lira

## Tecnologias utilizadas
- Node.js + TypeScript (`tsx`)
- Express
- MongoDB Atlas + Mongoose
- dotenv e cors

## Como executar localmente

1. Instale as dependências:
```bash
npm install
```

2. Crie um arquivo `.env` baseado no `.env.example` com a sua string de conexão do MongoDB Atlas:
```env
PORT=3000
MONGODB_URI=mongodb+srv://<db_username>:<db_password>@cluster1.9bew0if.mongodb.net/escola?retryWrites=true&w=majority
```

3. Inicie o servidor:
```bash
npm run dev
```

## Publicação
- **Repositório GitHub**: https://github.com/rodrigosout/projeto-api-rodrigo
- **API publicada (Render)**: https://projeto-api-rodrigo.onrender.com

## Endpoints disponíveis

| Método | Rota | Finalidade |
|---|---|---|
| GET | `/alunos` | Listar todos os alunos (aceita `?turma=` e `?turno=`) |
| GET | `/alunos/:id` | Consultar um aluno específico pelo ID |
| POST | `/alunos` | Cadastrar um novo aluno |
| PUT | `/alunos/:id` | Atualizar os dados de um aluno existente |
| DELETE | `/alunos/:id` | Excluir um aluno existente |
