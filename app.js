// src/app.js

const express = require('express');
const professorRoutes = require('./routes/professorRoutes');

const app = express();
const PORT = 3000;

// Middleware para parsear o body das requisições como JSON
app.use(express.json());

// Middleware para usar o router de professores
app.use('/professores', professorRoutes);

// Rota de teste
app.get('/', (req, res) => {
    res.send('API de Gerenciamento de Professores está rodando!');
});

app.listen(PORT, () => {
    console.log(`Servidor executando em http://localhost:${PORT}`);
});