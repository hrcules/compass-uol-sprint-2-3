const AWS = require('aws-sdk');


const s3 = new AWS.S3({
  region: 'us-east-1'
});

const bucketName = 'squad-5-teste'

async function envio_S3(data) {
  const params = {
    Bucket: bucketName,
    Key: `responses/noticias-${Date.now()}.json`,
    Body: JSON.stringify(data, null, 2),
    ContentType: 'application/json'
  };

  // tenta fazer o upload
  try {
    const result = await s3.upload(params).promise();
    console.log('Arquivo salvo no S3 com sucesso!', result.Location);
    return true;
  } catch (error) {
    console.error('Erro S3:', error.message);
    return false;
  }
}

module.exports = { envio_S3 }