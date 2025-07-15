const { salvarJSONnoS3 } = require('../src/services/s3_service');
require('dotenv').config();

// 👉 implemente ou importe essa função
function testarRss() {
  return new Date().toISOString().replace(/[:.]/g, '-').split('Z')[0] + '.json';
}

(async () => {
  try {
    const dadosNoticia = [
      { titulo: 'Notícia 1', link: 'https://exemplo.com/1.link' },
      { titulo: 'Notícia 2', link: 'https://exemplo.com/2.link' }
    ];

    const nomeArquivo = testarRss();          // agora existe
    await salvarJSONnoS3(dadosNoticia, nomeArquivo);

    console.log(`✅ Arquivo '${nomeArquivo}' enviado ao S3 com sucesso!`);
  } catch (err) {
    console.error('❌ Erro ao enviar JSON para o S3:', err.message);
  }
})();