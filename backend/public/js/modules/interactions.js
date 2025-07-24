import { CONFIG } from '../config/config.js';

export class UIInteractions {
    constructor() {
        this.init();
    }

    init() {
        this.setupMenuToggle();
        this.setupKeyboardNavigation();
        this.setupScrollBehavior();
    }

    setupMenuToggle() {
        const menuButton = document.querySelector('.menu-hamburger');
        if (!menuButton) return;

        menuButton.addEventListener('click', () => {
            const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
            menuButton.setAttribute('aria-expanded', !isExpanded);
            
            console.log('Menu toggle:', !isExpanded);
        });
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                const focusedElement = document.activeElement;
                
                if (focusedElement && (focusedElement.tagName === 'A' || focusedElement.tagName === 'BUTTON')) {
                    if (event.key === ' ') {
                        event.preventDefault();
                    }
                    focusedElement.click();
                }
            }
        });
    }

    setupScrollBehavior() {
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

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'polite');
        
        toast.innerHTML = `
            <div class="toast-content">
                <span class="toast-message">${message}</span>
                <button class="toast-close" aria-label="Fechar notificação">&times;</button>
            </div>
        `;

        Object.assign(toast.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 20px',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '500',
            zIndex: '1000',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            maxWidth: '300px',
            backgroundColor: type === 'error' ? '#dc3545' : type === 'success' ? '#28a745' : '#da0808'
        });

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.transform = 'translateX(0)';
        }, 100);

        const closeButton = toast.querySelector('.toast-close');
        const closeToast = () => {
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        };

        closeButton.addEventListener('click', closeToast);

        setTimeout(closeToast, 5000);
    }
}
