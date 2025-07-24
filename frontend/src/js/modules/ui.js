import { ImageService } from './image.js';
import { Utils } from './utils.js';
import { CONFIG } from '../config/config.js';

export class UIRenderer {
    constructor() {
        this.imageService = new ImageService();
    }

    async renderFeaturedArticle(noticia) {
        const featuredArticle = document.querySelector('.featured-article');
        if (!featuredArticle) return;

        const featuredImage = featuredArticle.querySelector('.featured-image');
        const featuredHeadline = document.getElementById('featured-headline');
        const publishTime = featuredArticle.querySelector('.publish-time');
        const commentsCount = featuredArticle.querySelector('.comments-count');
        const featuredSubtitle = document.getElementById('featured-subtitle');
        const featuredSummary = document.getElementById('featured-summary');
        const readMoreBtn = featuredArticle.querySelector('.read-more-btn');

        const imageUrl = await this.imageService.getPlaceholderImage(noticia.resumo, CONFIG.IMAGES.DEFAULT_WIDTH, CONFIG.IMAGES.DEFAULT_HEIGHT);
        featuredImage.style.backgroundImage = `url(${imageUrl})`;

        if (featuredHeadline) {
            featuredHeadline.textContent = noticia.titulo;
        }

        if (publishTime) {
            const dataFormatada = Utils.formatDate(noticia.data, 'time');
            const timeElement = publishTime.querySelector('span');
            if (timeElement) {
                timeElement.textContent = dataFormatada;
            }
            publishTime.setAttribute('datetime', noticia.data);
        }

        if (commentsCount) {
            commentsCount.innerHTML = `💬 ${CONFIG.TEXT.COMMENTS_COUNT}`;
        }

        const subtitulo = noticia.subtitulo || Utils.getFirstSentence(noticia.resumo);
        if (featuredSubtitle) {
            featuredSubtitle.textContent = subtitulo;
        }

        if (featuredSummary) {
            featuredSummary.textContent = Utils.truncateText(noticia.resumo);
        }

        if (readMoreBtn) {
            this.setupNewsLink(readMoreBtn, noticia, imageUrl);
        }
    }

    async renderNewsGrid(noticias) {
        const newsGrid = document.querySelector('.news-grid');
        if (!newsGrid) return;

        this.removeLoading();
        newsGrid.innerHTML = '';
        
        newsGrid.classList.add('dynamic');

        if (!Array.isArray(noticias) || noticias.length === 0) {
            newsGrid.innerHTML = '<div class="loading-placeholder"><p>Nenhuma notícia encontrada.</p></div>';
            return;
        }

        for (const noticia of noticias.slice(1)) {
            const card = await this.createNewsCard(noticia);
            newsGrid.appendChild(card);
        }
        
        this.applyDynamicHeights();
    }
    
    applyDynamicHeights() {
        const cards = document.querySelectorAll('.news-card');
        const cardSizes = ['card-small', 'card-medium', 'card-large', 'card-extra-large'];
        const weights = [0.4, 0.35, 0.2, 0.05]; 
        
        cards.forEach((card, index) => {
            card.classList.remove(...cardSizes);
            
            let sizeIndex;
            const random = Math.random();
            
            if (index % 5 === 0 && random < 0.3) {
                sizeIndex = Math.random() < 0.7 ? 2 : 3; 
            } else if (index % 3 === 0 && random < 0.4) {
                sizeIndex = 1; 
            } else {
                let cumulative = 0;
                sizeIndex = 0;
                for (let i = 0; i < weights.length; i++) {
                    cumulative += weights[i];
                    if (random <= cumulative) {
                        sizeIndex = i;
                        break;
                    }
                }
            }
            
            card.classList.add(cardSizes[sizeIndex]);
            
            if (sizeIndex >= 2) {
                card.style.setProperty('--card-glow', 'rgba(218, 8, 8, 0.1)');
            }
        });
    }

    async createNewsCard(noticia) {
        const card = document.createElement('article');
        card.className = 'news-card';

        const imageContainer = document.createElement('div');
        imageContainer.className = 'news-image-container';
        
        const img = document.createElement('img');
        const imageUrl = await this.imageService.getPlaceholderImage(noticia.resumo, CONFIG.IMAGES.CARD_WIDTH, CONFIG.IMAGES.CARD_HEIGHT);
        img.src = imageUrl;
        img.alt = noticia.titulo;
        img.className = 'news-image';
        
        imageContainer.appendChild(img);

        const content = document.createElement('div');
        content.className = 'card-content';

        const title = document.createElement('h3');
        title.className = 'news-title';
        title.textContent = noticia.titulo;

        const summary = document.createElement('p');
        summary.className = 'news-summary';
        summary.textContent = Utils.truncateText(noticia.resumo, 150);

        const meta = document.createElement('div');
        meta.className = 'meta news-meta';
        const dataFormatada = Utils.formatDate(noticia.data);
        
        const timeElement = document.createElement('span');
        timeElement.className = 'news-time';
        timeElement.textContent = dataFormatada;
        
        const commentsElement = document.createElement('span');
        commentsElement.className = 'news-comments';
        commentsElement.innerHTML = '💬 ' + Math.floor(Math.random() * 50 + 5); 
        
        meta.appendChild(timeElement);
        meta.appendChild(commentsElement);

        const link = document.createElement('a');
        link.innerHTML = '<span>Leia mais</span> <span>→</span>';
        link.style.cursor = 'pointer';
        this.setupNewsLink(link, noticia, imageUrl);

        content.appendChild(title);
        content.appendChild(summary);
        content.appendChild(meta);
        content.appendChild(link);
        
        card.appendChild(imageContainer);
        card.appendChild(content);

        return card;
    }

    setupNewsLink(link, noticia, imageUrl) {
        link.href = CONFIG.PAGES.DETAIL_PAGE;
        link.addEventListener('click', (event) => {
            event.preventDefault();
            noticia.imagem = imageUrl;
            Utils.saveToStorage(CONFIG.STORAGE.SELECTED_NEWS_KEY, noticia);
            window.location.href = CONFIG.PAGES.DETAIL_PAGE;
        });
    }

    showErrorMessage(message, apiUrl) {
        const newsGrid = document.querySelector('.news-grid');
        if (!newsGrid) return;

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

    showLoading(message = 'Carregando notícias...') {
        const newsGrid = document.querySelector('.news-grid');
        if (newsGrid) {
            newsGrid.innerHTML = `
                <div class="loading-placeholder" aria-live="polite">
                    <p>${message}</p>
                </div>
            `;
            newsGrid.setAttribute('aria-busy', 'true');
        }
    }

    removeLoading() {
        const newsGrid = document.querySelector('.news-grid');
        if (newsGrid) {
            newsGrid.setAttribute('aria-busy', 'false');
        }
    }
}
