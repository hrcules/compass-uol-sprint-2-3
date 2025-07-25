# PROJETO 2 - SPRINT 2 E 3 | INTELIGÊNCIA ARTIFICIAL

## 🧠 SOBRE O PROJETO

Este projeto foi desenvolvido como parte da **Sprint 2 e 3** do programa de **formação em Inteligência Artificial**, promovido pela **Compass UOL** em parceria com a **AWS**.

O objetivo foi criar uma API em **Node.js/JavaScript**, executada em **Docker na AWS**, capaz de extrair dados de um site com conteúdo em **formato RSS**, armazená-los em um **arquivo JSON em um bucket S3**, e permitir a **consulta via uma página HTML** simples.

***

## 🌍 SITE ESCOLHIDO

- **Fonte RSS:** G1 
- **URL do RSS:** https://g1.globo.com/rss/g1/

## 📁 ESTRUTURA DE PASTAS

```basht
📁backend/
├── 📁data/                               
│   └── noticias.json                      # Arquivo onde as notícias são salvas
│
├── 📁public/                             
│   ├── 📁css/                            
│   │   └── style.css                     # Estilos do site
│   ├── 📁js/                             
│   │   ├── 📁config/                     
│   │   │   └── config.js                 # Contém URLs e variáveis globais
│   │   ├── 📁modules/                    
│   │   │   ├── api.js                    # Comunicação com a API
│   │   │   ├── image.js                  # Manipulação de imagens
│   │   │   ├── interactions.js           # Eventos e interações com o usuário
│   │   │   ├── ui.js                     # Manipulação da interface (DOM)
│   │   │   └── utils.js                  # Funções auxiliares (ex: data, string)
│   │   └── 📁pages/                      
│   │        └── detail.js                # Lógica da página de detalhes de notícia
│   │   └── app.js
│   ├── 📁pages/                          # Páginas HTML do frontend
│   │   ├── dashboard.html                # Página de administração ou status
│   │   └── newpages.html                 # Página alternativa ou em teste             
│   ├── index.html                        # Página inicial com lista de notícias
│   └── README-front.md                   # Documentação do frontend
│
├── 📁src/                               # Código principal do backend
│   ├── 📁controllers/                   # Controladores da API
│   │   └── noticia_controller.js        # Lógica para manipular notícias
│   ├── 📁routes/                       
│   │   └── noticia_routes.js            # Define rotas como GET /noticias
│   └── 📁services/                      
│   │   ├── rss_service.js               # Lógica para ler e processar RSS
│   │   ├── s3_service.js                # Serviço de upload para AWS S3
│   └── app.js                           # Inicialização e configuração do Express
│
├── .env                                 # Variáveis de ambiente (porta, API, etc.)
├── package-lock.json                    # Lockfile do npm
├── package.json                         # Dependências e scripts do Node
├── .dockerignore                        # Arquivos ignorados pelo Docker
├── .gitignore                           # Arquivos ignorados pelo Git
├── docker-compose.yml                   # Orquestração com Docker Compose
├── dockerfile                           # Instruções para gerar imagem Docker
└── README.md                            # Documentação geral do projeto
```
***

## ⚙️ FUNCIONALIDADES IMPLEMENTADA

- 🔄 Leitura de conteúdo RSS da seção de esportes do G1 (em tempo real)
- 💾 Armazenamento dos dados extraídos em um arquivo `.json` dentro de um bucket S3
- ☁️ Envio automático do arquivo para o bucket AWS S3
- 🔎 API REST para consulta das notícias (GET /noticias)
- 🖥️ Interface HTML simples para consulta dos dados via navegador
- 🐳 Deploy da aplicação em contêiner Docker na AWS

***

## 🛠️ TECNOLOGIAS UTILIZADAS

- `Node.js`: Ambiente de execução JavaScript no backend.
- `Express.js`: Framework minimalista para criação de APIs em Node.js.
- `Docker`: Containerização da aplicação para garantir portabilidade e consistência no ambiente de execução.
- `AWS S3`: Serviço de armazenamento na nuvem utilizado para salvar o arquivo `noticias.json`.
- `AWS EC2`: Serviço de computação em nuvem utilizado para hospedar e executar a aplicação.
- `Postman`: Ferramenta de testes para requisições HTTP e depuração da API.
- `HTML/CSS`: Estrutura e estilo da interface web para exibição das notícias.
- `RSS Parser (npm)`: Biblioteca usada para converter feeds RSS (em XML) em objetos JavaScript.
- `AWS SDK (npm)`: SDK oficial da AWS para integração com os serviços da nuvem (como S3).
- `dotenv (npm)`: Gerenciamento de variáveis de ambiente de forma segura.
- `Git`: Controle de versão do projeto e colaboração entre os membros da equipe.

***

## 🧪 DETALHES DO DESENVOLVIMENTO

- A API foi criada com Node.js e Express;
- O feed RSS do G1 é lido com o pacote rss-parser;
- A cada atualização, o conteúdo lido é salvo no noticias.json e enviado ao S3;
- O frontend lê as informações da API e exibe em uma página HTML organizada;
- A aplicação roda localmente em um contêiner Docker;
- Todo o sistema pode ser testado usando o Postman ou diretamente no navegador.

***

## 🚧 DIFICULDADES ENCONTRADAS

Durante o desenvolvimento deste projeto, algumas dificuldades foram enfrentadas e superadas, contribuindo para o aprendizado prático:

- **⚠ Integração com RSS Feed:** A manipulação e extração de dados de feeds RSS exigiu o entendimento da estrutura `XML` e a conversão adequada para `JSON`, além de lidar com formatos variados entre diferentes fontes de notícias.

- **⚠ Configuração do Docker:** Foi necessário compreender e configurar corretamente o `Dockerfile` e o `docker-compose.yml`, garantindo que a aplicação `Node.js` rodasse corretamente em um ambiente isolado e estivesse pronta para deployment na `AWS`.

- **⚠ Acesso e uso do AWS S3:** Trabalhar com o serviço `S3` da AWS envolveu configurar permissões e políticas de acesso corretas, entender o uso de `buckets` e garantir a persistência e leitura dos dados `JSON` de forma segura.

- **⚠ Problemas de CORS e conexão entre front-end e back-end:** Durante a construção da página `HTML` para exibir os dados da API, surgiram desafios com o `CORS` e a correta comunicação entre o servidor `Node.js` e o `frontend`, principalmente ao testar em diferentes ambientes.

- **⚠ Tratamento de erros e respostas da API:** Garantir que a API retornasse mensagens apropriadas em caso de falhas na leitura do `RSS`, erro de conexão com a `AWS` ou ausência de dados foi um ponto que exigiu atenção para melhorar a experiência de uso.

- **⚠ Gerenciamento de dependências e alertas do NPM:** Algumas bibliotecas utilizadas mostraram avisos de obsolescência ou vulnerabilidade, o que exigiu atenção à segurança e à estabilidade da aplicação.

***

## 🖥️ COMO UTILIZAR O SISTEMA
1. **Clone o repositório:**

   ```bash
   git clone https://github.com/Compass-pb-aws-2025-JUNHO/sprints-2-3-junho.git
   ```

2. **Acesse a pasta do projeto:**

   ```bash
   cd sprints-2-3-junho
   ```

3. **Troque para a branch do Squad 4:**

   ```bash
   git checkout squad-4
   ```

4. **Instale as dependências:**

   ```bash
   npm install
   ```

5. **Configure as variáveis no .env:**

   ```bash
   S3_BUCKET_NAME=seu-bucket
   AWS_REGION=sua-regiao
   ```

6. **Inicie a aplicação:**

   ```bash
   npm run dev
   ```

7. **Acesse no navegador:**

   ```bash
   http://localhost:3000
   ```
***

## 📌 STATUS DO PROJETO
![Badge Concluído](http://img.shields.io/static/v1?label=STATUS&message=CONCLUÍDO&color=brightgreen&style=for-the-badge)

***

## 👥 AUTORES - SQUAD 4

- [Iago Ferreira Silva](https://github.com/Iago-Ferreira-Silva)  
- [Iara Rodrigues Beserra](https://github.com/iarabeserra)  
- [Vitória Iani Macedo Braga](https://github.com/viani234)  
- [José Guilherme Lino De Sá](https://github.com/GuilhermeLino3005)  
- [Carlos Eduardo Amaro De Sousa Franco De Sá](https://github.com/k4duzer4)