const { fetchRss } = require('../src/services/rss_service');
 
async function testarRss() {
  try {
    const noticias = await fetchRss();
    console.log(`Foram encontradas ${noticias.length} notícias:`);
    console.log(noticias.slice(0, 3)); // Mostra só as 3 primeiras
  } catch (error) {
    console.error('Erro ao buscar RSS:', error);
  }
}
 
testarRss();