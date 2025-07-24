import { Utils } from '../modules/utils.js';
import { CONFIG } from '../config/config.js';

/**
 * Página de detalhes da notícia
 */
class NewsDetailPage {
    constructor() {
        this.init();
        this.setupInteractions();
    }

    /**
     * Inicializa a página de detalhes
     */
    init() {
        console.log('🔍 Carregando página de detalhes...');
        
        const noticia = Utils.getFromStorage(CONFIG.STORAGE.SELECTED_NEWS_KEY);
        
        if (!noticia) {
            console.warn('⚠️ Notícia não encontrada no localStorage');
            this.showNotFoundMessage();
            return;
        }

        console.log('📰 Renderizando notícia:', noticia.titulo);
        this.renderNewsDetail(noticia);
    }

    /**
     * Configura interações específicas da página
     */
    setupInteractions() {
        // Botão voltar com teclado
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                const backButton = document.querySelector('.btn-back');
                if (backButton) {
                    backButton.click();
                }
            }
        });

        // Smooth scroll para âncoras
        this.setupSmoothScroll();
        
        // Loading state management
        this.manageLoadingState();
    }

    /**
     * Configura scroll suave
     */
    setupSmoothScroll() {
        document.addEventListener('click', (event) => {
            const target = event.target.closest('a[href^="#"]');
            if (target) {
                event.preventDefault();
                const targetId = target.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    }

    /**
     * Gerencia estado de loading
     */
    manageLoadingState() {
        const resumoElement = document.getElementById('resumo');
        if (resumoElement) {
            resumoElement.setAttribute('aria-busy', 'false');
        }
    }

    /**
     * Renderiza os detalhes da notícia
     * @param {Object} noticia - Dados da notícia
     */
    renderNewsDetail(noticia) {
        // Atualizar título da página
        document.title = `${noticia.titulo} | Compasso News`;

        // Elementos da página
        const imgElement = document.getElementById('imagem');
        const imgCaption = document.getElementById('image-caption');
        const tituloElement = document.getElementById('titulo');
        const resumoElement = document.getElementById('resumo');
        const linkG1Element = document.getElementById('link-g1');

        // Configurar imagem
        if (imgElement && noticia.imagem) {
            imgElement.src = noticia.imagem;
            imgElement.alt = `Imagem relacionada à notícia: ${noticia.titulo}`;
            
            // Atualizar caption para screen readers
            if (imgCaption) {
                imgCaption.textContent = `Imagem relacionada à notícia: ${noticia.titulo}`;
            }
        }

        // Configurar título
        if (tituloElement) {
            tituloElement.textContent = noticia.titulo;
        }

        // Configurar conteúdo
        if (resumoElement) {
            this.renderAnimatedContent(resumoElement, noticia);
        }

        // Configurar link externo
        if (linkG1Element) {
            if (noticia.link && noticia.link.startsWith("http")) {
                linkG1Element.href = noticia.link;
                linkG1Element.style.display = "inline-flex";
                linkG1Element.setAttribute('aria-label', `Continuar lendo "${noticia.titulo}" no site original`);
            } else {
                linkG1Element.style.display = "none";
            }
        }

        // Adicionar meta dados estruturados
        this.addStructuredData(noticia);
    }

    /**
     * Renderiza o conteúdo com animações
     * @param {HTMLElement} container - Container do resumo
     * @param {Object} noticia - Dados da notícia
     */
    renderAnimatedContent(container, noticia) {
        // Usar o resumo completo, sem truncamento
        const resumoTexto = Utils.getFullText(noticia.resumo);
        
        console.log('📝 Renderizando resumo completo:', resumoTexto.length, 'caracteres');
        
        // Divide o texto em parágrafos baseado em quebras de linha duplas ou pontos finais seguidos de espaço
        let paragrafos = resumoTexto.split(/\n\n|\. (?=[A-Z])/);
        
        // Se não houver divisões naturais, divide a cada 2-3 frases aproximadamente
        if (paragrafos.length === 1) {
            paragrafos = resumoTexto.split(/\. /);
            const paragrafosFormatados = [];
            let paragrafoAtual = '';
            
            paragrafos.forEach((frase, index) => {
                paragrafoAtual += frase;
                if (index < paragrafos.length - 1) {
                    paragrafoAtual += '. ';
                }
                
                // Agrupa 2-3 frases por parágrafo para melhor legibilidade
                if ((index + 1) % 3 === 0 || index === paragrafos.length - 1) {
                    paragrafosFormatados.push(paragrafoAtual.trim());
                    paragrafoAtual = '';
                }
            });
            paragrafos = paragrafosFormatados;
        }
        
        // Adiciona informações extras
        if (noticia.subtitulo) {
            paragrafos.unshift(`**Subtítulo:** ${noticia.subtitulo}`);
        }
        
        paragrafos.push(`**Publicado em:** ${Utils.formatDate(noticia.data)} às ${Utils.formatDate(noticia.data, 'time')}`);
        
        // Cria elementos de parágrafo com animação
        container.innerHTML = '';
        paragrafos.forEach((paragrafo, index) => {
            if (paragrafo.trim()) {
                const p = document.createElement('p');
                
                // Processa texto em negrito
                const textoProcessado = paragrafo.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                p.innerHTML = textoProcessado;
                
                // Configurações de animação
                p.style.opacity = '0';
                p.style.transform = 'translateY(20px)';
                p.style.transition = 'all 0.6s ease';
                p.style.transitionDelay = `${index * 0.1}s`;
                container.appendChild(p);
                
                // Anima o parágrafo após um pequeno delay
                setTimeout(() => {
                    p.style.opacity = '1';
                    p.style.transform = 'translateY(0)';
                }, 100 + (index * 100));
            }
        });
    }

    /**
     * Mostra mensagem quando notícia não é encontrada
     */
    showNotFoundMessage() {
        const main = document.querySelector('.main-content');
        if (main) {
            main.innerHTML = `
                <article class="news-detail-article" role="article">
                    <div class="loading-content">
                        <h1>📰 Notícia não encontrada</h1>
                        <p>A notícia que você está procurando não foi encontrada ou pode ter sido removida.</p>
                        <div style="margin-top: 30px;">
                            <a href="${CONFIG.PAGES.HOME_PAGE}" class="btn btn-primary">
                                <span>←</span> Voltar às notícias
                            </a>
                        </div>
                    </div>
                </article>
            `;
        }
    }

    /**
     * Adiciona dados estruturados para SEO
     * @param {Object} noticia - Dados da notícia
     */
    addStructuredData(noticia) {
        // Remove script existente se houver
        const existingScript = document.querySelector('script[type="application/ld+json"]');
        if (existingScript) {
            existingScript.remove();
        }

        // Criar dados estruturados JSON-LD
        const structuredData = {
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            "headline": noticia.titulo,
            "description": noticia.resumo,
            "datePublished": noticia.data,
            "author": {
                "@type": "Organization",
                "name": "Compasso News"
            },
            "publisher": {
                "@type": "Organization",
                "name": "Compasso News",
                "logo": {
                    "@type": "ImageObject",
                    "url": "https://example.com/logo.png"
                }
            }
        };

        if (noticia.imagem) {
            structuredData.image = noticia.imagem;
        }

        if (noticia.link) {
            structuredData.url = noticia.link;
        }

        // Adicionar script ao head
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(structuredData);
        document.head.appendChild(script);
    }
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    new NewsDetailPage();
});
