import express from "express";
import cors from "cors";
import "dotenv/config";
import alunoRoutes from "./routes/alunoRoutes";
import { conectarBanco } from "./config/database";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Escola funcionando!");
});

app.use("/alunos", alunoRoutes);

const porta = process.env.PORT || 3000;

async function iniciarServidor() {
  await conectarBanco();
  app.listen(porta, () => {
    console.log("OK! Porta: " + porta);
  });
}

iniciarServidor();
