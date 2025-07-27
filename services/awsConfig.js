require('dotenv').config();
const AWS = require('aws-sdk');

// Config automatica pro EC2 ou local (usando .env)
AWS.config.update({
  region: process.env.AWS_REGION || 'us-east-1'
});

// se tiver rodando localmente, usa credenciais do .env
if (process.env.NODE_ENV !== 'production') {
  AWS.config.update({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
  });
}

const s3 = new AWS.S3({
  apiVersion: '2006-03-01',
  signatureVersion: 'v4'
});

module.exports = { s3 };