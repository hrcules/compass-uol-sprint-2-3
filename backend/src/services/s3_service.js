const AWS = require('aws-sdk');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const AWS_BUCKET_NAME=noticias-g1-squad4
const AWS_REGION=us-east-1

const s3 = new AWS.S3();

const caminhoArquivo = path.join(__dirname, '../../data/noticias.json');

const enviarParaS3 = () => {
    const dados = fs.readFileSync(caminhoArquivo);

    const params = {
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: 'noticias.json',
        Body: dados,
        ContentType: 'application/json'
    };

    s3.upload(params, (err, data) => {
        if (err) {
            console.error('Erro ao enviar para o S3:', err);
        } else {
            console.log('Arquivo enviado para o S3 com sucesso:', data.Location);
        }
    });
};

module.exports = { enviarParaS3 };