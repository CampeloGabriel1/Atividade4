const professores = require("../professores");

exports.getProfessores = (req, res) => {
  res.json(professores);
};

// src/controllers/pController.js

let professores = require("../../data/professores"); // Importa e mantém a referência aos dados

// Helper para encontrar o índice do professor
const findProfessorIndex = (id) => professores.findIndex((p) => p.id === id);

// 1. Listar todos os professores (GET /professores)
exports.listarTodos = (req, res) => {
  return res.status(200).json(professores);
};

// 2. Buscar um professor por ID (GET /professores/:id)
exports.getProfessorById = (req, res) => {
  const professorId = req.params.id;
  console.log(professorId);
  const professores = professores.find((p) => p.id == professorId);
  if (!professores) {
    return res.status(404).json({ mensagem: "Professor não encontrado" });
  }
  res.json(professores);
};

// 3. Listar todas as turmas de um professor (GET /professores/:id/turmas)
exports.listarTurmas = (req, res) => {
  const { id } = req.params;
  const professor = professores.find((p) => p.id === id);

  if (!professor) {
    return res.status(404).json({ mensagem: "Professor não encontrado." });
  }

  return res.json(professor.turmas);
};

// 4. Atualizar dados de um professor (PUT /professores/:id)
exports.atualizarProfessor = (req, res) => {
  const { id } = req.params;
  const { nome, idade, departamento } = req.body;
  const index = findProfessorIndex(id);

  if (index === -1) {
    // Requisito: Se for informado um id inválido retornar “Id não existente”
    return res.status(404).json({ mensagem: "Id não existente" });
  }

  // Atualiza apenas os campos permitidos
  professores[index] = {
    ...professores[index],
    nome: nome || professores[index].nome,
    idade: idade || professores[index].idade,
    departamento: departamento || professores[index].departamento,
  };

  return res.status(200).json(professores[index]);
};

// 5. Adicionar uma turma para um professor (POST /professores/:id/turmas)
exports.adicionarTurma = (req, res) => {
  const { id } = req.params;
  const { codigo, disciplina, alunos } = req.body; // Espera { codigo: "X", disciplina: "Y", alunos: [...] }
  const index = findProfessorIndex(id);

  if (index === -1) {
    return res.status(404).json({ mensagem: "Professor não encontrado." });
  }

  const novaTurma = { codigo, disciplina, alunos: alunos || [] };
  professores[index].turmas.push(novaTurma);

  return res.status(201).json(professores[index]);
};

// 6. Listar professores por departamento (GET /professores/departamento/:departamento)
exports.listarPorDepartamento = (req, res) => {
  const { departamento } = req.params;
  // O departamento no URL pode vir com espaços ou capitalização diferente.
  // Usamos toLocaleLowerCase() para garantir a comparação
  const termoBusca = departamento.toLocaleLowerCase();

  const professoresFiltrados = professores.filter(
    (p) => p.departamento.toLocaleLowerCase() === termoBusca
  );

  return res.status(200).json(professoresFiltrados);
};

// 7. Remover um professor (DELETE /professores/:id)
exports.removerProfessor = (req, res) => {
  const { id } = req.params;
  const index = findProfessorIndex(id);

  if (index === -1) {
    // Requisito: Se for informado um id inválido retornar “Id não existente”
    return res.status(404).json({ mensagem: "Id não existente" });
  }

  // Remove o professor do array e armazena o removido
  const [professorRemovido] = professores.splice(index, 1);

  return res.status(200).json({
    mensagem: `Professor ${professorRemovido.nome} removido com sucesso.`,
    professor: professorRemovido,
  });
};
