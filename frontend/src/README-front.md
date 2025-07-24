# Frontend - Compasso News (Refatorado)

## 📁 Estrutura Refatorada com Módulos ES6

O frontend foi completamente refatorado para usar módulos ES6, melhorando a organização, manutenibilidade e escalabilidade do código.

### 🗂️ Nova Estrutura de Arquivos

```
frontend/
├── index.html                    # Página principal
├── src/
│   ├── css/
│   │   └── style.css            # Estilos da aplicação
│   ├── js/
│   │   ├── app.js               # Aplicação principal
│   │   ├── config/
│   │   │   └── config.js        # Configurações centralizadas
│   │   ├── modules/
│   │   │   ├── api.js           # Serviço de API
│   │   │   ├── image.js         # Serviço de imagens
│   │   │   ├── ui.js            # Renderização da UI
│   │   │   └── utils.js         # Utilitários gerais
│   │   └── pages/
│   │       └── detail.js        # Página de detalhes
│   └── pages/
│       └── newpages.html        # Página de detalhes da notícia
```

## � Módulos Implementados

### 1. **ApiService** (`modules/api.js`)
- Comunicação com a API de notícias
- Gerenciamento de dados mockados para fallback
- Tratamento de erros de rede

### 2. **ImageService** (`modules/image.js`)
- Integração com Unsplash API
- Extração de palavras-chave do conteúdo
- Geração de imagens placeholder

### 3. **Utils** (`modules/utils.js`)
- Utilitários para formatação de texto e data
- Gerenciamento do localStorage
- Funções auxiliares reutilizáveis

### 4. **UIRenderer** (`modules/ui.js`)
- Renderização do artigo em destaque
- Criação do grid de notícias
- Gerenciamento de estados (loading, erro)

### 5. **Config** (`config/config.js`)
- Configurações centralizadas da aplicação
- URLs da API, chaves de serviços externos
- Constantes e configurações de layout

### 📁 public/assets/

Contém arquivos estáticos variados, como imagens, fontes e ícones utilizados na interface.

---

### 📁 public/components/

Componentes HTML reutilizáveis, como cabeçalho (`header.html`), rodapé (`footer.html`) e outros blocos modulares que são carregados dinamicamente via JavaScript para facilitar a manutenção e organização do código.

---

### 📁 public/pages/

Arquivos HTML correspondentes a páginas específicas da aplicação. Usado para organizar múltiplas páginas ou telas dentro do projeto.

---

### 📁 public/scripts/

Arquivos JavaScript que controlam a lógica da interface, manipulação do DOM, e comunicação com a API. Exemplos incluem `main.js` e `api.js`.

---

### 📁 public/styles/

Arquivos CSS responsáveis pela estilização da interface. Podem estar organizados em múltiplos arquivos conforme a necessidade do projeto, como `reset.css`, `layout.css` e `style.css`.

---

### 📄 public/index.html

Página principal da aplicação. Este arquivo é o ponto de entrada que carrega os componentes, estilos e scripts para exibir o conteúdo ao usuário.

---

### 📄 readme-front.md

Arquivo de documentação técnica do front-end, detalhando a estrutura, tecnologias, instruções de execução e publicação do projeto.

---