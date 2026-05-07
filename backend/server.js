const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

app.use(cors());
app.use(express.json());

// conexão MongoDB
mongoose.connect(
  'mongodb+srv://admin:abc123456@cluster0.cgrkvxu.mongodb.net/cabelodenovo?retryWrites=true&w=majority'
)
.then(() => console.log('Conectado ao MongoDB'))
.catch(err => console.log(err));

// 👇 MODEL (estrutura do banco)
const Usuario = mongoose.model('Usuario', {
  nome: String,
  telefone: String,
  email: String
});

// rota POST
app.post('/api/dados', async (req, res) => {
  const { nome, telefone, email } = req.body;

  const novoUsuario = new Usuario({
    nome,
    telefone,
    email
  });

  await novoUsuario.save();

  res.json({ sucesso: true });
});

// rota GET
app.get('/api/dados', async (req, res) => {
  const usuarios = await Usuario.find();

  res.json(usuarios);
});

app.listen(5000, () => {
  console.log('Servidor rodando em http://localhost:5000');
});