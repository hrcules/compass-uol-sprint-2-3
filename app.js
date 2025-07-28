require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const { buscaRSS } = require('./services/coletarRSS.js');
const { envio_S3 } = require('./services/envioS3.js');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Puxar os arquivos do front
app.use(express.static(path.join(__dirname, 'frontend')));

// Rota principal
app.get('/api/fetch', async (req, res) => {
  try {
    //  Busca os dados
    const noticias = await buscaRSS();


    if (!noticias || noticias.length === 0) {
      return res.status(404).json({ error: "Nenhuma notícia encontrada" });
    }

    const respostaFormatada = {
      title: "Feed RSS do UOL (Live)",
      description: "Dados buscados em tempo real",
      link: "https://www.uol.com.br",
      items: noticias.map(item => ({
        title: item.titulo,
        link: item.link,
        summary: item.resumo,
        pubDate: item.data
      })),
      timestamp: new Date().toISOString()
    };

    // Salva no S3 
    envio_S3(respostaFormatada)
      .then(() => console.log('Dados salvos no S3 com sucesso'))
      .catch(err => console.error('Erro ao salvar no S3:', err));
    

    // Responde ao frontend primeiro
    return res.json(respostaFormatada);
    
  } catch (error) {
    res.status(500).json({ error: "Falha ao buscar feed" });
  }
});

// Rota principal que serve o frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Frontend: http://localhost:${PORT}`);
  console.log(`API rodando em http://localhost:${PORT}/fetch`);
});