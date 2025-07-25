# Leitor de RSS com Node.js, Docker e AWS

## 📝 Descrição do Projeto  
Este projeto consiste em uma API em Node.js executada em ambiente Docker na AWS, que realiza:

- Leitura de um feed RSS público,
- Extração e persistência dos dados em um arquivo JSON no Amazon S3,
- Exposição desses dados via rota HTTP e exibição em uma página HTML simples.

---

## ⚙️ Tecnologias Utilizadas

### 🔧 Backend

🚀 **Frameworks**  
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white&style=flat) ![Express](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white&style=flat)

- **Node.js**: ambiente de execução JavaScript no servidor.  
- **Express**: framework para criação de APIs REST.

---

📦 **Bibliotecas**  
![dotenv](https://img.shields.io/badge/dotenv-8DD6F9?logo=dotenv&logoColor=white&style=flat) ![AWS SDK](https://img.shields.io/badge/AWS_SDK-232F3E?logo=amazon-aws&logoColor=white&style=flat) ![rss-parser](https://img.shields.io/badge/rss--parser-FFA500?logo=rss&logoColor=white&style=flat) ![html-to-text](https://img.shields.io/badge/html--to--text-ff69b4?style=flat) ![compression](https://img.shields.io/badge/compression-007acc?style=flat) ![CORS](https://img.shields.io/badge/CORS-4B32C3?style=flat)

- **dotenv**: gerenciamento de variáveis de ambiente.  
- **@aws-sdk/client-s3**: SDK oficial da AWS para manipulação do S3.  
- **rss-parser**: leitura e parsing de feeds RSS.  
- **html-to-text**: conversão de HTML para texto puro.  
- **compression**: compactação automática das respostas HTTP.  
- **cors**: middleware para controle de CORS (requisições entre origens diferentes).

---

### 🌐 Frontend  
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white&style=flat) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white&style=flat) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black&style=flat)

- HTML, CSS e JavaScript puro para estruturar, estilizar e dinamizar a interface.

---

### 🐳 Containerização  
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white&style=flat) ![Docker Compose](https://img.shields.io/badge/Docker_Compose-1488C6?logo=docker&logoColor=white&style=flat)

- Docker para empacotamento da aplicação.  
- Docker Compose para orquestração dos containers.

---

### ☁️ Cloud (Integração)  
![Amazon S3](https://img.shields.io/badge/Amazon_S3-569A31?logo=amazon-aws&logoColor=white&style=flat)

- Amazon S3 para armazenamento do arquivo JSON extraído do feed RSS.
---

## 📁 Estrutura de Pastas
```bash
.
├── public/ # Arquivos visíveis no frontend
│ ├── index.html # Interface HTML principal
│ ├── script.js # Lógica JS da interface (interações com a API)
│ └── style.css # Estilos da interface
├── services/ # Serviços da aplicação
│ ├── rssService.js # Responsável por extrair e formatar o feed RSS
│ └── s3Service.js # Funções para salvar e consultar o feed no S3
├── utils/ # Funções utilitárias
│ └── streamToString.js # Converte stream em string (para leitura do S3)
├── .dockerignore # Arquivos e pastas ignorados pelo Docker
├── .gitignore # Arquivos ignorados pelo Git
├── Dockerfile # Instruções para construir a imagem Docker
├── docker-compose.yml # Orquestração do container Docker
├── package.json # Dependências e scripts do Node.js
└──  server.js # Servidor Express (rotas e integração)
```

---

## ✅ Funcionalidades

- Consome feed RSS público de um site escolhido pelo squad.
- Salva o conteúdo extraído em arquivo `.json` no bucket S3.
- Fornece uma rota HTTP que exibe os dados armazenados.
- Página HTML simples acessível publicamente com os dados.
- Permite busca por palavras-chave dentro do conteúdo.

---

## 👥 Autores

- [@André Vasconcelos](https://github.com/AndreVasconcel)
- [@Darysthon Guimarâes](https://github.com/Darysthon)
- [@Larissa Carvalho](https://github.com/larissacarvalho04)
- [@Maria Sabina](https://github.com/msassas)