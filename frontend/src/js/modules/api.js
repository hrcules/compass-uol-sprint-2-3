import { CONFIG } from '../config/config.js';

export class ApiService {
    constructor(baseUrl = CONFIG.API.BASE_URL) {
        this.baseUrl = baseUrl;
    }

    async fetchNoticias() {
        try {
            const response = await fetch(`${this.baseUrl}${CONFIG.API.ENDPOINTS.NOTICIAS}`);
            if (!response.ok) {
                throw new Error(`Erro na resposta da rede: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Erro ao buscar notícias da API:', error);
            throw error;
        }
    }

    getMockData() {
        return [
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
    }
}
