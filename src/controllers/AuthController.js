// src/controllers/AuthController.js
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = new PrismaClient();

async function login(req, res) {
  const { email, senha } = req.body;
  try {
    const usuario = await prisma.usuario.findUnique({ where: { email } });
    if (!usuario) return res.status(404).json({ erro: 'Usuário não encontrado' });

    // Em um sistema real, a senha no banco estaria em hash. 
    // Para simplificar a sua demo, você pode usar uma comparação direta se não quiser cadastrar usuários com hash agora.
    // const senhaValida = await bcrypt.compare(senha, usuario.senha);
    const senhaValida = (senha === usuario.senha); 

    if (!senhaValida) return res.status(401).json({ erro: 'Credenciais inválidas' });

    const token = jwt.sign({ id: usuario.id, cargo: usuario.cargo }, process.env.JWT_SECRET, { expiresIn: '8h' });
    return res.status(200).json({ mensagem: 'Login bem-sucedido', token });
  } catch (error) {
    return res.status(500).json({ erro: 'Erro interno' });
  }
}

module.exports = { login };