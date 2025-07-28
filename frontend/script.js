const refreshBtn = document.getElementById('refreshBtn'); // Busco o botão "Atualizar Feed"
const feedInfoDiv = document.getElementById('feedInfo');  // Busco a div onde mostra o título e descrição do feed
const articlesDiv = document.getElementById('articles');  // Busco a div onde coloco os artigos
const API_BASE_URL = window.location.origin;

async function fetchFeed() {
  feedInfoDiv.textContent = 'Carregando...'; // Mostro texto de carregamento
  articlesDiv.innerHTML = '';               // Limpo os artigos anteriores

  try {
    const response = await fetch(`${API_BASE_URL}/api/fetch`); // Faço requisição GET para o backend
    if (!response.ok) throw new Error('Falha ao carregar feed'); // Trato erro se resposta não for OK

    const data = await response.json(); // Converto resposta em JSON

    // Atualizo o título, descrição e link do feed
    feedInfoDiv.innerHTML = `
      <h2>${data.title}</h2>
      <p>${data.description || ''}</p>
      <a href="${data.link}" target="_blank" rel="noopener noreferrer">Visitar site</a>
    `;

    // Se não houver itens, mostro mensagem e paro
    if (!data.items || data.items.length === 0) {
      articlesDiv.innerHTML = '<p>Nenhum artigo encontrado.</p>';
      return;
    }

    // Para cada item no feed, crio um card de artigo
    data.items.forEach(item => {
      const article = document.createElement('div'); // Crio div para o artigo
      article.className = 'article';                 // Aplico classe CSS

      // Preencho o HTML do artigo com título, resumo e data
      article.innerHTML = `
        <h3><a href="${item.link}" target="_blank" rel="noopener noreferrer">${item.title}</a></h3>
        <p>${item.summary || item.description || ''}</p>
        <small>Publicado em: ${new Date(item.pubDate || item.date).toLocaleString()}</small>
      `;

      articlesDiv.appendChild(article); // Adiciono artigo à div principal
    });
  } catch (error) {
    feedInfoDiv.textContent = 'Erro ao atualizar feed.'; // Mostro erro na interface
    console.error(error); // Mostro erro no console
  }
}

// Quando clico no botão, disparo a função fetchFeed
refreshBtn.addEventListener('click', (e) => {
  e.preventDefault(); 
  fetchFeed();
});
// Assim que a página carrega, já busco o feed automaticamente
fetchFeed();
