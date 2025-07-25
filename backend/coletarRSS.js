require("dotenv").config({ path: "./backend/.env" }); //Protege arquivos sensíveis, como as chaves AWS
const axios = require("axios"); // Faz requisição HTTP para pegar o RSS
const { XMLParser } = require("fast-xml-parser"); // Converte XML em JSON
const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3"); // Cliente para enviar dados ao S3
const fs = require("fs"); // Biblioteca para salvar arquivos
const path = require("path"); // Resolve caminhos de arquivos

// Configura o cliente do S3 -> Conecta na aws
const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

// Função que busca o RSS e transforma em JSON
