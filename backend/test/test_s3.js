const { fetchRss } = require('../src/services/rss_service');
const { uploadToS3 } = require('../src/services/s3_service');

async function testarUpload() {
  try {
    const noticias = await fetchRss();
    const url = await uploadToS3(noticias);
    console.log('Arquivo disponível em:', url);
  } catch (err) {
    console.error('Erro ao testar S3:', err);
  }
}

testarUpload();