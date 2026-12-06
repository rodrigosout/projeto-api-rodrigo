import { Router } from "express";
import * as alunoController from "../controllers/alunoController";

const router = Router();

router.get("/", alunoController.recuperarTodos);
router.get("/:id", alunoController.recuperarPorId);
router.post("/", alunoController.cadastrar);
router.put("/:id", alunoController.atualizarPorId);
router.delete("/:id", alunoController.removerPorId);

export default router;
