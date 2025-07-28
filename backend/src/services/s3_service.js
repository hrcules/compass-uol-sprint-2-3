const AWS = require('aws-sdk');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

const AWS_BUCKET_NAME = 'noticias-g1-squad4';
const AWS_REGION = 'us-east-1';

const s3 = new AWS.S3({ region: AWS_REGION });

const caminhoArquivo = path.join(__dirname, '../../data/noticias.json');

async function salvarNoS3() {
    try {
        const dados = await fs.readFile(caminhoArquivo);

        const params = {
            Bucket: AWS_BUCKET_NAME,
            Key: 'noticias.json',
            Body: dados,
            ContentType: 'application/json'
        };

        const data = await s3.upload(params).promise();
        console.log('Arquivo enviado para o S3 com sucesso:', data.Location);
        return data.Location;
    } catch (err) {
        console.error('Erro ao enviar para o S3:', err);
        throw err;
    }
}

async function carregarDoS3() {
    try {
        const params = {
            Bucket: AWS_BUCKET_NAME,
            Key: 'noticias.json'
        };

        const data = await s3.getObject(params).promise();
        // Retorna o conteúdo do arquivo como string
        return data.Body.toString('utf-8');
    } catch (err) {
        console.error('Erro ao carregar do S3:', err);
        throw err;
    }
}

module.exports = { salvarNoS3, carregarDoS3 };