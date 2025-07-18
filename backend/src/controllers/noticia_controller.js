const fs = require('fs');
const path = require('path');

const caminhoNoticias = path.join(__dirname, '../../data/noticias.json');

const getNoticias = (req, res) => {
    try {
        const dados = fs.readFileSync(caminhoNoticias, 'utf-8');
        const noticias = JSON.parse(dados);
        res.status(200).json(noticias);
    }   catch (err) {
        res.status(500).json({ erro: 'Erro ao ler o arquivo de notícias.' });
    }
};

module.exports = { getNoticias };
