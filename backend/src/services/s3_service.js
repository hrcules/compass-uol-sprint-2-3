const aws = require("@aws-sdk/client-s3");
const s3 = new S3Client({ 
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY,
    secretAccessKey: process.env.AWS_SECRET_KEY,
  }
});

async function enviarParaS3(nomeArquivo, conteudo) {
  const comando = new PutObjectCommand({
    Bucket: process.env.BUCKET_NAME,
    Key: nomeArquivo,
    Body: JSON.stringify(conteudo, null, 2),
    ContentType: 'application/json',
  });
  const { salvarJSONnoS3 } = require('../src/services/s3_service.js');
require('dotenv').config();
  await s3.send(comando);
}
 
module.exports = { enviarParaS3 };