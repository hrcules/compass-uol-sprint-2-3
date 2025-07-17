const path = require('path');
const fs = require('fs');

const origem = path.resolve(__dirname, '../temp/rss-g1.json');
const destino = path.resolve(__dirname, '../noticias.json');

try {
  fs.copyFileSync(origem, destino);
  console.log('Arquivo copiado com sucesso!');
} catch (error) {
  console.error('Erro ao copiar:', error);
}
