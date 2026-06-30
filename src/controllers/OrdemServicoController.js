// src/controllers/OrdemServicoController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function abrirOS(req, res) {
  const { descricao, ativoId } = req.body;
  try {
    const novaOS = await prisma.ordemServico.create({
      data: { descricao, ativoId }
    });
    return res.status(201).json(novaOS);
  } catch (error) {
    return res.status(400).json({ erro: 'Erro ao abrir OS. Verifique se o ID do Ativo está correto.' });
  }
}

module.exports = { abrirOS };