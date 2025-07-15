const Parser = require('rss-parser');
const parser = new Parser();
 
async function fetchRss() {
  const feed = await parser.parseURL('https://g1.globo.com/rss/g1/');
 
  return feed.items.map(item => ({
    titulo: item.title,
    link: item.link,
    data: item.pubDate,
    resumo: item.contentSnippet,
  }));
}
 
module.exports = { fetchRss };