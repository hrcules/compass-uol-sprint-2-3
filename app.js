require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { buscaRSS } = require('./services/coletarRSS.js');
const { envio_S3 } = require('./services/envioS3.js');

const app = express();
app.use(cors());
const port = 3000;


// Rota principal
app.get('/fetch', async (req, res) => {
  try {
    //  Busca os dados
    const noticias = await buscaRSS();

    // Salva no S3 
    const envio = await envio_S3(noticias);
    
    if (!envio){
      console.warn('Envio ao S3 mal sucedido')
    }

    // Responde ao frontend primeiro
    return res.json({
      title: "Feed RSS do UOL (Live)",
      description: "Dados buscados em tempo real",
      link: "https://www.uol.com.br",
      items: noticias.map(item => ({
        title: item.titulo,
        link: item.link,
        summary: item.resumo,
        pubDate: item.data
      }))
    });
    
  } catch (error) {
    res.status(500).json({ error: "Falha ao buscar feed" });
  }
});

app.listen(port, () => {
  console.log(`API rodando em http://localhost:${port}/fetch`);
});