const { s3 } = require('./awsConfig');

const BUCKET_NAME = process.env.S3_BUCKET_NAME || 'squad-5-teste';

async function envio_S3(data) {
  const params = {
    Bucket: BUCKET_NAME,
    Key: `responses/noticias-${Date.now()}.json`,
    Body: JSON.stringify(data, null, 2),
    ContentType: 'application/json'
  };

  // tenta fazer o upload
  try {
    const result = await s3.upload(params).promise();
    console.log('Arquivo salvo no S3 com sucesso!', result.Location);
    return result;
  } catch (error) {
    console.error('Erro S3:', error.message);
    throw error;
  }
}

module.exports = { envio_S3 }