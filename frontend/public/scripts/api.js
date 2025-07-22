document.addEventListener('DOMContentLoaded', () => {
    const newsGrid = document.querySelector('.news-grid');
    const featuredArticle = document.querySelector('.featured-article');

    // --- Dados de Exemplo (Fallback) ---
    const mockNoticias = [
        {
            titulo: "Tecnologia Avança em 2025",
            subtitulo: "Inovações que estão mudando o mundo",
            link: "#",
            data: "2025-07-17T12:00:00Z",
            resumo: "Novas inovações tecnológicas estão transformando o mercado global. Empresas de IA lideram o caminho com soluções inovadoras."
        },
        {
            titulo: "Eventos Culturais em São Paulo",
            link: "#",
            data: "2025-07-17T10:00:00Z",
            resumo: "A cidade sedia festivais de arte e música neste fim de semana, atraindo milhares de visitantes. Shows e exposições estão programados."
        }
    ];

    function getKeyword(resumo) {
        const stopWords = new Set([
            'a', 'o', 'as', 'os', 'de', 'do', 'da', 'das', 'em', 'no', 'na', 'nos', 'nas', 'para', 'com', 'e', 'é', 'são',
            'foi', 'foram', 'ser', 'ter', 'um', 'uma', 'uns', 'umas', 'que', 'se', 'mas', 'por', 'pelo', 'pela', 'pelos',
            'pelas', 'seu', 'sua', 'seus', 'suas', 'este', 'esta', 'isto', 'esse', 'essa', 'isso', 'aquele', 'aquela',
            'à', 'ao', 'aos', 'com', 'como', 'quando', 'onde', 'quem', 'qual', 'mais', 'muito', 'está', 'estão', 'era'
        ]);

        const palavras = resumo
            .toLowerCase()
            .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "")
            .trim()
            .split(/\s+/);

        const frequencia = {};
        for (const palavra of palavras) {
            if (palavra.length > 3 && !stopWords.has(palavra)) {
                frequencia[palavra] = (frequencia[palavra] || 0) + 1;
            }
        }

        let palavraChave = 'noticia'; 
        let maxFrequencia = 0;

        for (const palavra in frequencia) {
            if (frequencia[palavra] > maxFrequencia) {
                maxFrequencia = frequencia[palavra];
                palavraChave = palavra;
            }
        }

        return palavraChave;
    }

    async function getPlaceholderImage(resumo, width = 800, height = 500) {
        const keyword = getKeyword(resumo).replace(/[^a-zA-Z0-9]/g, '');
        try {
            const response = await fetch(`https://api.unsplash.com/search/photos?query=${keyword}&client_id=K9HldYwrPWvc3krIZa8UyKtP7AgkFW-SYqWKOdC-EaE`);
            if (!response.ok) {
                throw new Error(`Erro na Unsplash API: ${response.status}`);
            }
            const data = await response.json();
            return data.results[0]?.urls?.regular || `https://placehold.co/${width}x${height}/eee/333?text=${keyword}`;
        } catch (error) {
            console.error('Erro ao buscar imagem na Unsplash:', error);
            return `https://placehold.co/${width}x${height}/eee/333?text=${keyword}`;
        }
    }

    // --- Função para Limitar o Tamanho do Resumo ---
    function truncateSummary(text, maxLength = 150) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength).trim() + '...';
    }

    // --- Função para Extrair a Primeira Frase do Resumo ---
    function getFirstSentence(text) {
        const match = text.match(/[^.,]+[.,]/);
        return match ? match[0].trim() : text.split(' ')[0] || 'Sem subtítulo';
    }

    // --- Função para Renderizar o Artigo em Destaque ---
    async function renderFeaturedArticle(noticia) {
        if (!featuredArticle) return;

        const imageOverlay = featuredArticle.querySelector('.image-overlay');
        const featuredImage = featuredArticle.querySelector('.featured-image');
        const featuredText = featuredArticle.querySelector('.featured-text');

        // Atualiza a imagem de fundo com palavra-chave do resumo
        const imageUrl = await getPlaceholderImage(noticia.resumo, 800, 500);
        featuredImage.style.backgroundImage = `url(${imageUrl})`;

        // Atualiza o título e metadados no overlay
        imageOverlay.querySelector('h3').textContent = noticia.titulo;
        const dataFormatada = new Date(noticia.data).toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit'
        });
        imageOverlay.querySelector('.meta').innerHTML = `<span>${dataFormatada}</span> <span>💬 10</span>`;

        // Define o subtítulo (usa a primeira frase do resumo se não houver subtítulo)
        const subtitulo = noticia.subtitulo || getFirstSentence(noticia.resumo);
        featuredText.querySelector('h4').textContent = subtitulo;

        // Limita o tamanho do resumo
        featuredText.querySelector('p').textContent = truncateSummary(noticia.resumo);
        featuredText.querySelector('a').href = noticia.link;
    }

    // --- Função para Renderizar os Cards de Notícias ---
    async function renderNews(noticias) {
        if (!newsGrid) return;

        // Limpa os cards existentes
        newsGrid.innerHTML = '';

        if (!Array.isArray(noticias) || noticias.length === 0) {
            newsGrid.innerHTML = '<p>Nenhuma notícia encontrada.</p>';
            return;
        }

        // Renderiza os cards, excluindo a primeira notícia (usada no destaque)
        for (const noticia of noticias.slice(1)) {
            const card = document.createElement('article');
            card.className = 'news-card';

            const img = document.createElement('img');
            // Pega a imagem para o card e também para salvar na notícia
            const imageUrl = await getPlaceholderImage(noticia.resumo, 300, 200);
            img.src = imageUrl;
            img.alt = noticia.titulo;
            noticia.imagem = imageUrl; // guarda a imagem na notícia para a página detalhe

            const content = document.createElement('div');
            content.className = 'card-content';

            const title = document.createElement('h3');
            title.textContent = noticia.titulo;

            const meta = document.createElement('div');
            meta.className = 'meta';
            const dataFormatada = new Date(noticia.data).toLocaleDateString('pt-BR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });
            meta.innerHTML = `<span>${dataFormatada}</span>`;

            const link = document.createElement('a');
            link.href = 'public/pages/newspage.html'; // direciona para a página de notícia completa
            link.textContent = 'Leia mais';
            link.style.cursor = 'pointer';
            link.addEventListener('click', (event) => {
                event.preventDefault(); // evita o comportamento padrão do link
                localStorage.setItem('noticiaSelecionada', JSON.stringify(noticia));
                window.location.href = 'news-page.html';
            });

            content.appendChild(title);
            content.appendChild(meta);
            content.appendChild(link);

            card.appendChild(img);
            card.appendChild(content);

            newsGrid.appendChild(card);
        }
    }

    // --- Função para Buscar os Dados da API ---
    async function fetchAndRenderNews() {
        if (newsGrid) {
            newsGrid.innerHTML = '<p>Carregando notícias da API...</p>';
        }

        const apiUrl = 'http://localhost:3000/noticias';

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error(`Erro na resposta da rede: ${response.status}`);
            }
            const data = await response.json();
            newsGrid.innerHTML = '';

            // Renderiza a primeira notícia como destaque, se existir
            if (data.length > 0) {
                await renderFeaturedArticle(data[0]);
            }

            // Renderiza as demais notícias na grade
            await renderNews(data);
        } catch (error) {
            console.error('Erro ao buscar notícias da API:', error);

            if (newsGrid) {
                const errorMessage = document.createElement('div');
                errorMessage.style.gridColumn = '1 / -1';
                errorMessage.style.padding = '15px';
                errorMessage.style.backgroundColor = '#fffbe6';
                errorMessage.style.border = '1px solid #ffe58f';
                errorMessage.style.borderRadius = '8px';
                errorMessage.innerHTML = `
                    <h4 style="margin-top:0; color: #ad8b00;">Falha na Conexão com a API</h4>
                    <p style="margin-bottom:0;">Não foi possível buscar as notícias de <strong>${apiUrl}</strong>.</p>
                    <p style="margin-top:10px; margin-bottom:0; font-style: italic;">Carregando dados de exemplo para demonstração...</p>
                `;
                newsGrid.innerHTML = '';
                newsGrid.appendChild(errorMessage);
            }

            // Renderiza a primeira notícia de exemplo como destaque
            if (mockNoticias.length > 0) {
                await renderFeaturedArticle(mockNoticias[0]);
            }

            // Renderiza as demais notícias de exemplo
            await renderNews(mockNoticias);
        }
    }

    fetchAndRenderNews();
});
