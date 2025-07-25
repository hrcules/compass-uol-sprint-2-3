# Frontend - Compasso News 

Portal de notícias moderno desenvolvido com **JavaScript ES6+** e **Node.js**. O frontend foi integrado ao backend Express.js, oferecendo uma experiência completa de agregação e visualização de notícias via RSS.

**Principais funcionalidades:**
- 📰 Portal de notícias com design responsivo
- ⚙️ Dashboard administrativo para gerenciamento
- 🖼️ Integração com Unsplash para imagens dinâmicas
- 🔄 Atualizações em tempo real via Server-Sent Events
- 📱 Interface mobile-first com acessibilidade

### 🗂️  Estrutura de Arquivos

```
backend/
├── public/                       # Frontend (arquivos públicos servidos pelo Express)
│   ├── index.html               # Página principal do portal de notícias
│   ├── css/
│   │   └── style.css           # Estilos da aplicação
│   ├── js/
│   │   ├── app.js              # Aplicação principal
│   │   ├── config/
│   │   │   └── config.js       # Configurações centralizadas
│   │   └── modules/
│   │       ├── api.js          # Serviço de comunicação com API
│   │       ├── image.js        # Serviço de imagens (Unsplash)
│   │       ├── interactions.js # Interações da UI (menu, teclado, scroll)
│   │       ├── ui.js           # Renderização da UI
│   │       └── utils.js        # Utilitários gerais
│   ├── pages/
│   │   ├── dashboard.html      # Dashboard de gerenciamento
│   │   └── newpages.html       # Página de detalhes da notícia
│   └── README-front.md         # Este arquivo
├── src/                         # Backend (código servidor)
│   ├── app.js                  # Servidor Express
│   ├── controllers/
│   ├── routes/
│   └── services/
└── package.json                # Dependências do projeto
```

## 🚀 Rotas Disponíveis

### **Frontend (Páginas)**
- **`http://localhost:3000/`** → Dashboard de gerenciamento
- **`http://localhost:3000/index.html`** → Portal principal de notícias
- **`http://localhost:3000/pages/newpages.html`** → Página de detalhes das notícias

### **Backend (API)**
- **`http://localhost:3000/noticias`** → API JSON das notícias
- **`http://localhost:3000/buscar-noticias`** → Endpoint para buscar novas notícias
- **`http://localhost:3000/events`** → Server-Sent Events para atualizações em tempo real
## 🔧 Módulos Implementados

### 1. **ApiService** (`js/modules/api.js`)
- Comunicação com a API backend de notícias (`/noticias`)
- Gerenciamento de dados mockados para fallback
- Tratamento de erros de rede e conectividade
- Base URL configurável via `config.js`

### 2. **ImageService** (`js/modules/image.js`)
- Integração com Unsplash API para imagens relacionadas
- Extração inteligente de palavras-chave do conteúdo
- Geração de imagens placeholder com dimensões personalizáveis
- Cache de imagens para melhor performance

### 3. **UIInteractions** (`js/modules/interactions.js`)
- Gerenciamento do menu hamburger mobile
- Navegação por teclado (Enter, Espaço)
- Scroll suave para elementos âncora
- Sistema de notificações toast
- Acessibilidade aprimorada

### 4. **UIRenderer** (`js/modules/ui.js`)
- Renderização dinâmica do artigo em destaque
- Criação do grid responsivo de notícias
- Gerenciamento de estados (loading, erro, vazio)
- Componentes reutilizáveis de UI
- Integração com ImageService

### 5. **Utils** (`js/modules/utils.js`)
- Formatação de texto (truncamento inteligente)
- Formatação de datas em português brasileiro
- Gerenciamento do localStorage para persistência
- Funções auxiliares reutilizáveis
- Sanitização de dados

### 6. **Config** (`js/config/config.js`)
- Configurações centralizadas da aplicação
- URLs da API e endpoints
- Chaves de serviços externos (Unsplash)
- Constantes de layout e comportamento
- Configurações de armazenamento

## � Páginas da Aplicação

### **🏠 index.html - Portal Principal**
- Interface principal do portal de notícias
- Seção de notícia em destaque com imagem
- Grid responsivo das últimas notícias
- Design moderno com foco na experiência do usuário

### **⚙️ dashboard.html - Painel de Controle**
- Interface de gerenciamento administrativo
- Botão para buscar novas notícias via RSS
- Monitoramento em tempo real via Server-Sent Events
- Estatísticas e controles do sistema

### **📄 newpages.html - Detalhes da Notícia**
- Visualização completa da notícia selecionada
- Layout otimizado para leitura
- Navegação de retorno integrada
- Dados estruturados para SEO

## 🎨 Estilos e Design

### **CSS Moderno (`css/style.css`)**
- Design responsivo mobile-first
- CSS Grid e Flexbox para layouts
- Variáveis CSS para temas consistentes
- Animações e transições suaves
- Tipografia otimizada para leitura

### **Recursos de Acessibilidade**
- Navegação por teclado completa
- Atributos ARIA apropriados
- Contraste de cores adequado
- Textos alternativos em imagens
- Foco visual claro

## � Como Executar

### **Desenvolvimento Local**

1. **Instalar dependências:**
   ```bash
   cd backend
   npm install
   ```

2. **Iniciar servidor:**
   ```bash
   npm start
   # ou para desenvolvimento
   npm run dev
   ```

3. **Acessar aplicação:**
   - Dashboard: `http://localhost:3000/`
   - Portal: `http://localhost:3000/index.html`

## � Tecnologias Utilizadas

### **Frontend**
- **HTML5** semântico com acessibilidade
- **CSS3** moderno com Grid e Flexbox
- **JavaScript ES6+** com módulos nativos
- **Fetch API** para requisições HTTP
- **Unsplash API** para imagens dinâmicas

### **Backend Integrado**
- **Node.js** com Express.js
- **RSS Parser** para agregação de notícias
- **AWS S3** para armazenamento (opcional)
- **Server-Sent Events** para atualizações em tempo real

## 🔄 Fluxo de Dados

1. **RSS Service** busca notícias de fontes externas
2. **API Routes** servem dados em formato JSON
3. **Frontend** consome API via `ApiService`
4. **UI Renderer** exibe dados na interface
5. **Image Service** busca imagens relacionadas
6. **LocalStorage** persiste dados do usuário

## � Melhorias Implementadas

### **Performance**
- Lazy loading de imagens
- Cache de dados no localStorage
- Minificação de recursos
- Preconnect para fontes externas

### **UX/UI**
- Interface responsiva e intuitiva
- Loading states informativos
- Feedback visual para ações
- Navegação fluida entre páginas

### **Manutenibilidade**
- Código modular com ES6
- Configurações centralizadas
- Documentação inline
- Estrutura escalável

---

## � Notas de Desenvolvimento

- **Compatibilidade:** Navegadores modernos com suporte a ES6 modules
- **Responsividade:** Design mobile-first com breakpoints otimizados
- **SEO:** Meta tags e dados estruturados implementados
- **Acessibilidade:** Conformidade com WCAG 2.1 AA