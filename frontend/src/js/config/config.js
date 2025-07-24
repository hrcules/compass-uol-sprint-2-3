
export const CONFIG = {
    API: {
        BASE_URL: 'http://localhost:3000',
        ENDPOINTS: {
            NOTICIAS: '/noticias'
        }
    },

    UNSPLASH: {
        CLIENT_ID: 'K9HldYwrPWvc3krIZa8UyKtP7AgkFW-SYqWKOdC-EaE'
    },

    IMAGES: {
        DEFAULT_WIDTH: 800,
        DEFAULT_HEIGHT: 500,
        CARD_WIDTH: 300,
        CARD_HEIGHT: 200
    },

    TEXT: {
        MAX_SUMMARY_LENGTH: 500, 
        COMMENTS_COUNT: 10
    },

    STORAGE: {
        SELECTED_NEWS_KEY: 'noticiaSelecionada'
    },

    PAGES: {
        DETAIL_PAGE: './src/pages/newpages.html',
        HOME_PAGE: '../../index.html'
    }
};
