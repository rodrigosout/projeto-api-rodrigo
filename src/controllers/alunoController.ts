import { Request, Response } from "express";
import * as alunoService from "../services/alunoService";

export async function recuperarTodos(req: Request, res: Response) {
  try {
    const turma = req.query.turma ? String(req.query.turma) : undefined;
    const turno = req.query.turno ? String(req.query.turno) : undefined;
    const alunos = await alunoService.recuperarTodos(turma, turno);
    return res.status(200).json(alunos);
  } catch (erro) {
    return res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function recuperarPorId(req: Request, res: Response) {
  try {
    const aluno = await alunoService.recuperarPorId(String(req.params.id));
    if (!aluno) {
      return res.status(404).json({ mensagem: "Aluno não encontrado" });
    }
    return res.status(200).json(aluno);
  } catch (erro) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }
}

export async function cadastrar(req: Request, res: Response) {
  try {
    const { nome, matricula, turma, idade, turno } = req.body;
    if (!nome || !matricula || !turma || idade === undefined || !turno) {
      return res.status(400).json({
        mensagem: "Campos obrigatórios: nome, matricula, turma, idade e turno"
      });
    }

    const aluno = await alunoService.cadastrar({ nome, matricula, turma, idade, turno });
    return res.status(201).json(aluno);
  } catch (erro) {
    return res.status(400).json({ mensagem: "Dados inválidos para cadastro" });
  }
}

export async function atualizarPorId(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    const { nome, matricula, turma, idade, turno } = req.body;
    const dadosAtualizados: Record<string, unknown> = {};

    if (nome !== undefined) dadosAtualizados.nome = nome;
    if (matricula !== undefined) dadosAtualizados.matricula = matricula;
    if (turma !== undefined) dadosAtualizados.turma = turma;
    if (idade !== undefined) dadosAtualizados.idade = idade;
    if (turno !== undefined) dadosAtualizados.turno = turno;

    if (Object.keys(dadosAtualizados).length === 0) {
      return res.status(400).json({
        mensagem: "Informe ao menos um campo para atualizar"
      });
    }

    const aluno = await alunoService.atualizarPorId(id, dadosAtualizados);
    if (!aluno) {
      return res.status(404).json({ mensagem: "Aluno não encontrado" });
    }
    return res.status(200).json(aluno);
  } catch (erro) {
    return res.status(400).json({ mensagem: "ID ou dados inválidos" });
  }
}

export async function removerPorId(req: Request, res: Response) {
  try {
    const aluno = await alunoService.removerPorId(String(req.params.id));
    if (!aluno) {
      return res.status(404).json({ mensagem: "Aluno não encontrado" });
    }
    return res.status(204).send();
  } catch (erro) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }
}
