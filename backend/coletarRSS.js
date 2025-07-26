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

// Busca o RSS e transforma em JSON
async function buscaRSS() {
  try {
    console.log("Buscando feed do UOL...");

    //Requisição HTTP para evitar bloqueio do site UOL
    const response = await axios.get(
      "https://rss.uol.com.br/feed/noticias.xml",
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          Accept: "application/xml",
        },
        timeout: 10000,
      }
    );
    // Transforma o XML em JS
    const parser = new XMLParser();
    const feed = parser.parse(response.data);

    // Adapta para estrutura do UOL e informa a quantidade de notícias encontradas
    const totalNoticias = feed.rss.channel.item || [];
    console.log(`${totalNoticias.length} notícias encontradas`);

    return totalNoticias.map((noticia, index) => ({
      id: index + 1,
      titulo: noticia.title,
      link: noticia.link,
      data: noticia.pubDate || new Date().toISOString(),
      resumo: noticia.description || "",
    }));
    //Se não conseguir buscar o RSS informa ao usuário
  } catch (error) {
    console.error("Falha ao buscar feed RSS!");
  }
}
// Função que serve para enviar os dados para o S3 na aws
async function envio_S3(data) {
  const filePath = path.join(__dirname, "noticias.json");
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  
  await s3.send(new PutObjectCommand({
    Bucket: process.env.S3_BUCKET,
    Key: 'noticias.json',
    Body: fs.readFileSync(filePath),
    ContentType: 'application/json'
  }));
}

//Função que inicializa o script
async function main() {
  try {
    const noticias = await buscaRSS();
    await envio_S3(noticias);
    console.log("Dados salvos no S3!");
  } catch (error) {
    console.error("Erro crítico: ", error.message);
    process.exit(1);
  }
}

main();
