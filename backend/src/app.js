const express = require('express');
const app = express();

const noticiaRoutes = require('./routes/noticia_routes');

app.use(express.json());
app.use('/', noticiaRoutes);

app.get('/', (req, res) => {
  res.send('API de Notícias está funcionando!');
});

module.exports = app;
