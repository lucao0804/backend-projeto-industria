// src/routes.js
const express = require('express');
const routes = express.Router();

const AuthController = require('./controllers/AuthController');
const AtivoController = require('./controllers/AtivoController');
const OrdemServicoController = require('./controllers/OrdemServicoController');

// RF001
routes.post('/login', AuthController.login);

// RF002
routes.post('/ativos', AtivoController.criarAtivo);

// RF003
routes.post('/os', OrdemServicoController.abrirOS);

module.exports = routes;