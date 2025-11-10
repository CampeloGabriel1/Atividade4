let professores = require("../data/professores"); s

const findProfessorIndex = (id) => professores.findIndex((p) => p.id === id);

// 1. Listar todos os professores 
exports.listarTodos = (req, res) => {
  return res.status(200).json(professores);
};

// 2. Buscar um professor por ID 
exports.getProfessorById = (req, res) => {
  const professorId = req.params.id;
  console.log(professorId);
  const professorEncontrado = professores.find((p) => p.id === professorId);
  if (!professorEncontrado) {
    return res.status(404).json({ mensagem: "Professor não encontrado" });
  }
  res.json(professorEncontrado);
};

// 3. Listar todas as turmas de um professor 
exports.listarTurmas = (req, res) => {
  const { id } = req.params;
  const professor = professores.find((p) => p.id === id);

  if (!professor) {
    return res.status(404).json({ mensagem: "Professor não encontrado." });
  }

  return res.json(professor.turmas);
};

// 4. Atualizar dados de um professor 
exports.atualizarProfessor = (req, res) => {
  const { id } = req.params;
  const { nome, idade, departamento } = req.body;
  const index = findProfessorIndex(id);

  if (index === -1) {
    return res.status(404).json({ mensagem: "Id não existente" });
  }
  professores[index] = {
    ...professores[index],
    nome: nome || professores[index].nome,
    idade: idade || professores[index].idade,
    departamento: departamento || professores[index].departamento,
  };

  return res.status(200).json(professores[index]);
};

// 5. Adicionar uma turma para um professor 
exports.adicionarTurma = (req, res) => {
  const { id } = req.params;
  const { codigo, disciplina, alunos } = req.body;
  const index = findProfessorIndex(id);

  if (index === -1) {
    return res.status(404).json({ mensagem: "Professor não encontrado." });
  }

  const novaTurma = { codigo, disciplina, alunos: alunos || [] };
  professores[index].turmas.push(novaTurma);

  return res.status(201).json(professores[index]);
};

// 6. Listar professores por departamento
exports.listarPorDepartamento = (req, res) => {
  const { departamento } = req.params;
  const termoBusca = departamento.toLocaleLowerCase();

  const professoresFiltrados = professores.filter(
    (p) => p.departamento.toLocaleLowerCase() === termoBusca
  );

  return res.status(200).json(professoresFiltrados);
};

// 7. Remover um professor 
exports.removerProfessor = (req, res) => {
  const { id } = req.params;
  const index = findProfessorIndex(id);

  if (index === -1) {
    return res.status(404).json({ mensagem: "Id não existente" });
  }

  const [professorRemovido] = professores.splice(index, 1);

  return res.status(200).json({
    mensagem: `Professor ${professorRemovido.nome} removido com sucesso.`,
    professor: professorRemovido,
  });
};
