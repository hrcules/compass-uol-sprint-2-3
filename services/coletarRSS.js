require("dotenv").config({ path: "./backend/.env" }); //Protege arquivos sensíveis, como as chaves AWS
const axios = require("axios"); // Faz requisição HTTP para pegar o RSS
const { XMLParser } = require("fast-xml-parser"); // Converte XML em JSON
const fs = require("fs"); // Biblioteca para salvar arquivos
const path = require("path"); // Resolve caminhos de arquivos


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



module.exports = { buscaRSS}
