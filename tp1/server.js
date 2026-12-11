const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index');
});

app.post('/enviar', (req, res) => {
  const { nome, sobrenome, cidade } = req.body;
  const infoUsuario = `${nome} ${sobrenome}, de ${cidade}`;

  res.render('resposta', { infoUsuario });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});