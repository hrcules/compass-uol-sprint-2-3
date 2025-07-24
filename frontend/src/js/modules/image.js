import { CONFIG } from '../config/config.js';

export class ImageService {
    constructor() {
        this.unsplashClientId = CONFIG.UNSPLASH.CLIENT_ID;
    }

    getKeyword(resumo) {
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

    async getPlaceholderImage(resumo, width = CONFIG.IMAGES.DEFAULT_WIDTH, height = CONFIG.IMAGES.DEFAULT_HEIGHT) {
        const keyword = this.getKeyword(resumo).replace(/[^a-zA-Z0-9]/g, '');
        try {
            const response = await fetch(`https://api.unsplash.com/search/photos?query=${keyword}&client_id=${this.unsplashClientId}`);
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
}
