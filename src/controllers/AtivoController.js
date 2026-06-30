// src/controllers/AtivoController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function criarAtivo(req, res) {
  const { nome, modelo, numeroSerie } = req.body;
  try {
    const novoAtivo = await prisma.ativo.create({
      data: { nome, modelo, numeroSerie }
    });
    return res.status(201).json(novoAtivo);
  } catch (error) {
    return res.status(400).json({ erro: 'Erro ao cadastrar maquinário. Verifique se o Número de Série já existe.' });
  }
}

module.exports = { criarAtivo };