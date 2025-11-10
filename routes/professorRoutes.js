// src/routes/professorRoutes.js

const express = require("express");
const router = express.Router();
const pController = require("../controllers/pController");

// Rota base: /professores

// 1. Listar todos os professores
// Endpoint: GET /professores
router.get("/", pController.listarTodos);

// 6. Listar professores por departamento (DEVE vir antes de /:id para não confundir com o ID)
// Endpoint: GET /professores/departamento/:departamento
router.get("/departamento/:departamento", pController.listarPorDepartamento);

// 2. Buscar um professor por ID
// Endpoint: GET /professores/:id
router.get("/:id", pController.buscarPorId);

// 3. Listar todas as turmas de um professor
// Endpoint: GET /professores/:id/turmas
router.get("/:id/turmas", pController.listarTurmas);

// 4. Atualizar dados de um professor
// Endpoint: PUT /professores/:id
router.put("/:id", pController.atualizarProfessor);

// 5. Adicionar uma turma para um professor
// Endpoint: POST /professores/:id/turmas
router.post("/:id/turmas", pController.adicionarTurma);

// 7. Remover um professor
// Endpoint: DELETE /professores/:id
router.delete("/:id", pController.removerProfessor);

module.exports = router;
