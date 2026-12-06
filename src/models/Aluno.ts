import { Schema, model } from "mongoose";

export interface IAluno {
  nome: string;
  matricula: string;
  turma: string;
  idade: number;
  turno: string;
}

const alunoSchema = new Schema<IAluno>({
  nome: { type: String, required: true },
  matricula: { type: String, required: true },
  turma: { type: String, required: true },
  idade: { type: Number, required: true },
  turno: { type: String, required: true }
});

export const Aluno = model<IAluno>("Aluno", alunoSchema);
