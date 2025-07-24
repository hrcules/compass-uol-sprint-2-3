import { CONFIG } from '../config/config.js';

export class Utils {
    static truncateText(text, maxLength = CONFIG.TEXT.MAX_SUMMARY_LENGTH) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength).trim() + '...';
    }
    
    static getFullText(text) {
        return text;
    }

    static getFirstSentence(text) {
        const match = text.match(/[^.,]+[.,]/);
        return match ? match[0].trim() : text.split(' ')[0] || 'Sem subtítulo';
    }

    static formatDate(dateString, format = 'date') {
        const date = new Date(dateString);
        
        if (format === 'time') {
            return date.toLocaleTimeString('pt-BR', {
                hour: '2-digit',
                minute: '2-digit'
            });
        }
        
        return date.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    }

    static saveToStorage(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (error) {
            console.error('Erro ao salvar no localStorage:', error);
        }
    }

    static getFromStorage(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Erro ao recuperar do localStorage:', error);
            return null;
        }
    }
}
