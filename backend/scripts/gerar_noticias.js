const path = require('path');
const fs = require('fs');

const origem = path.resolve(__dirname, '../data/rss-g1.json');
const destino = path.resolve(__dirname, '../data/noticias.json');


if (fs.existsSync(origem)) {
  try {
    fs.copyFileSync(origem, destino);
    console.log('\x1b[32m✔ Arquivo noticias.json gerado com sucesso a partir do rss-g1.json!\x1b[0m');
  } catch (error) {
    console.error('\x1b[31m✖ Erro ao copiar o arquivo:\x1b[0m', error.message);
  }
} else {
  console.error('\x1b[31m✖ Arquivo rss-g1.json não encontrado. Geração abortada.\x1b[0m');
}
