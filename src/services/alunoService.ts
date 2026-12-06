import { Aluno, IAluno } from "../models/Aluno";

export function recuperarTodos(turma?: string, turno?: string) {
  const filtro: { turma?: string; turno?: string } = {};
  if (turma) filtro.turma = turma;
  if (turno) filtro.turno = turno;
  return Aluno.find(filtro);
}

export function recuperarPorId(id: string) {
  return Aluno.findById(id);
}

export function cadastrar(dados: IAluno) {
  return Aluno.create(dados);
}

export function atualizarPorId(id: string, dados: Partial<IAluno>) {
  return Aluno.findByIdAndUpdate(id, dados, { new: true, runValidators: true });
}

export function removerPorId(id: string) {
  return Aluno.findByIdAndDelete(id);
}
