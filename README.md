# Leitor de RSS com Node.js, Docker e AWS

## 📝 Descrição do Projeto  
Este projeto consiste em uma API em Node.js executada em ambiente Docker na AWS, que realiza:

- Leitura de um feed RSS público,
- Extração e persistência dos dados em um arquivo JSON no Amazon S3,
- Exposição desses dados via rota HTTP e exibição em uma página HTML simples.

---

## ⚙️ Como Utilizar

🔗 **Link do Projeto:** [http://appsquad2compass-env.us-east-1.elasticbeanstalk.com/](http://appsquad2compass-env.us-east-1.elasticbeanstalk.com/)

📰 **Feed RSS Utilizado:** [https://res.stj.jus.br/hrestp-c-portalp/RSS.xml](https://res.stj.jus.br/hrestp-c-portalp/RSS.xml)

Siga os passos abaixo para utilizar a aplicação:

1. **Clique no botão "Extrair Conteúdo RSS"**  
   Extrai e salva o feed RSS no Amazon S3.

2. **Clique em "Verificar Última Atualização"**  
   Informa a data da última atualização do feed RSS.

3. **Clique em "Baixar conteúdos com 'edital'"**  
   Filtra as notícias que contêm a palavra "edital" e gera um arquivo `.txt`.

4. **Utilize a caixa de pesquisa**  
   Permite buscar qualquer termo desejado nas notícias extraídas.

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
![Elastic Beanstalk](https://img.shields.io/badge/Elastic_Beanstalk-527FFF?logo=amazon-aws&logoColor=white&style=flat)

- Amazon S3 para armazenamento do arquivo JSON extraído do feed RSS.  
- Elastic Beanstalk para deploy e escalabilidade automática da aplicação Node.js.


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

## ⚠️ Dificuldades Encontradas

### 🔐 Utilização de Credenciais vs IAM Roles
Inicialmente, foi tentado utilizar as credenciais de acesso diretamente para consumir os serviços da AWS.  
No entanto, devido à **rotação automática das credenciais** no ambiente, essa abordagem se mostrou inviável e gerava falhas recorrentes.  
A solução mais eficaz foi utilizar **IAM Roles**, que além de mais seguras, permitiram um controle de permissões mais granular e automatizado, simplificando o acesso aos serviços como o Amazon S3 e o Elastic Beanstalk.

### 🗂️ Organização de Pastas e Arquivos
Durante o desenvolvimento, houve desafios na definição de uma estrutura de pastas que favorecesse a separação entre código estático (HTML/CSS/JS), lógica de API e funções auxiliares.

### 🔄 Lógica para Utilização dos Fetchs
Foi necessário implementar chamadas assíncronas (`fetch`) para comunicação entre o front-end e as rotas da API backend.  
Cada função exigiu cuidados como testes e ajustes para garantir o comportamento esperado da aplicação, especialmente considerando as respostas assíncronas e a interação com serviços externos.

## 👥 Autores

- [@André Vasconcelos](https://github.com/AndreVasconcel)
- [@Darysthon Guimarães](https://github.com/Darysthon)
- [@Larissa Carvalho](https://github.com/larissacarvalho04)
- [@Maria Sabina](https://github.com/msassas)