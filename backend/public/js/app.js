import { ApiService } from './modules/api.js';
import { UIRenderer } from './modules/ui.js';
import { UIInteractions } from './modules/interactions.js';
import { CONFIG } from './config/config.js';

class NewsApp {
    constructor() {
        this.apiService = new ApiService();
        this.uiRenderer = new UIRenderer();
        this.uiInteractions = new UIInteractions();
    }

    async init() {
        try {
            console.log('🚀 Inicializando Compasso News...');
            await this.loadNews();
            console.log('✅ Aplicação inicializada com sucesso!');
        } catch (error) {
            console.error('❌ Erro ao inicializar aplicação:', error);
            this.uiInteractions.showToast('Erro ao carregar a aplicação', 'error');
        }
    }

    async loadNews() {
        this.uiRenderer.showLoading('Carregando notícias da API...');

        try {
            console.log('📡 Buscando notícias da API...');
            const noticias = await this.apiService.fetchNoticias();
            
            console.log(`📰 ${noticias.length} notícias carregadas com sucesso!`);
            
            if (noticias.length > 0) {
                await this.uiRenderer.renderFeaturedArticle(noticias[0]);
            }
            
            await this.uiRenderer.renderNewsGrid(noticias);
            
            console.log(`✅ ${noticias.length} notícias carregadas e exibidas!`);
            
        } catch (error) {
            console.warn('⚠️ Erro ao buscar notícias da API:', error.message);
            console.log('🔄 Carregando dados de exemplo...');
            
            this.uiRenderer.showErrorMessage(
                'Falha na conexão com a API', 
                this.apiService.baseUrl + CONFIG.API.ENDPOINTS.NOTICIAS
            );
            
            const mockData = this.apiService.getMockData();
            
            if (mockData.length > 0) {
                await this.uiRenderer.renderFeaturedArticle(mockData[0]);
            }
            
            await this.uiRenderer.renderNewsGrid(mockData);
            
            console.log('📄 Dados de exemplo carregados para demonstração');
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const app = new NewsApp();
    app.init();
});
