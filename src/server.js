// src/server.js
const express = require('express');
const routes = require('./routes');

const app = express();

// Permite que o Express entenda requisições em formato JSON (essencial para o Postman)
app.use(express.json());

// Adiciona as rotas ao servidor
app.use(routes);

const PORTA = 3000;
app.listen(PORTA, () => {
  console.log(`Servidor da Indústria rodando na porta ${PORTA} 🚀`);
});