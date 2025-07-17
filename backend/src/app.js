const express = require('express');
const app = express();

const noticiaRoutes = require('./routes/noticia_routes');

app.use(express.json());
app.use('/', noticiaRoutes);

app.get('/', (req, res) => {
  res.send('API de Notícias está funcionando!');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\x1b[36mServidor rodando na porta ${PORT}\x1b[0m`);
  console.log(`\x1b[32m➡ Acesse: http://localhost:${PORT}\x1b[0m`);
});