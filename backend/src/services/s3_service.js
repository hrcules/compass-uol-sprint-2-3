const AWS = require('aws-sdk');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION,
});

async function uploadToS3(data, filename = 'rss-g1.json') {
  const filePath = path.join(__dirname, '..', '..', 'temp', filename);

  if (!fs.existsSync(path.dirname(filePath))) {
    fs.mkdirSync(path.dirname(filePath));
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  const fileContent = fs.readFileSync(filePath);

  const params = {
    Bucket: process.env.S3_BUCKET_NAME,
    Key: filename,
    Body: fileContent,
    ContentType: 'application/json',
  };

  try {
    const result = await s3.upload(params).promise();
    console.log('Upload feito com sucesso:', result.Location);
    return result.Location;
  } catch (error) {
    console.error('Erro ao enviar para o S3:', error);
    throw error;
  }
}

module.exports = { uploadToS3 };