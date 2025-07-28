# API Node.js com Docker e AWS — Projeto Feed RSS NASA

## 📑 Sumário

1. [Introdução](#-introdução)
2. [URL para Acesso à Página](#-url-para-acesso-à-página)
3. [Desenvolvimento do Projeto](#-desenvolvimento-do-projeto)
4. [Dificuldades Conhecidas](#-dificuldades-conhecidas)
5. [Como Utilizar o Sistema](#-como-utilizar-o-sistema)
6. [Autores](#-autores)
7. [Estrutura de Pastas](#-estrutura-de-pastas)
---

## 🚀 Introdução

Este projeto é uma API Node.js que integra serviços da AWS para leitura, tradução e armazenamento de feeds RSS. A aplicação extrai informações de três feeds RSS oficiais do site da NASA, traduz o conteúdo para o português utilizando o Amazon Translate e salva os dados em arquivos JSON, que podem ser enviados ao Amazon S3.

### Feeds utilizados:

* [NASA Aeronáutica](https://www.nasa.gov/aeronautics/feed/)
* [Imagem do Dia - IOTD](https://www.nasa.gov/feeds/iotd-feed/)
* [Estações Espaciais](https://www.nasa.gov/missions/station/feed/)

O objetivo da avaliação foi desenvolver uma aplicação funcional que demonstra conhecimentos em AWS, Node.js, Docker e manipulação de APIs externas, com foco em integração, deploy e automação de processos.

---
## 🌐 URL para Acesso à Página

> [http://ec2-44-222-208-107.compute-1.amazonaws.com/](http://ec2-44-222-208-107.compute-1.amazonaws.com/)

---

## 🛠️ Desenvolvimento do Projeto

A aplicação foi construída utilizando:

* **Node.js** — ambiente de execução JavaScript
* **Express** — framework para API REST
* **Docker** — containerização da aplicação
* **AWS S3** — armazenamento dos arquivos traduzidos
* **AWS EC2** — hospedagem da aplicação em nuvem
* **AWS Translate** — tradução do conteúdo para PT-BR
* **HTML / CSS / JavaScript** — frontend estático
* **RSS Parser** — leitura dos feeds RSS
* **AWS SDK** — comunicação com serviços AWS
* **dotenv** — gerenciamento de variáveis de ambiente
* **Git** — controle de versão

Durante o desenvolvimento, adotamos uma arquitetura modular e reutilizável, facilitando a manutenção e a escalabilidade da aplicação.

---

## ⚠️ Dificuldades Conhecidas

Durante o desenvolvimento do projeto, enfrentamos os seguintes desafios:

* **Credenciais AWS:** Configuração correta de permissões e variáveis de ambiente para acesso ao S3 e uso do Translate.
* **Permissões SSH:** Ajustes nas permissões do arquivo `.pem` para acesso seguro à instância EC2.
* **Docker na EC2:** Instalação, configuração e execução de containers Docker na AWS EC2.
* **Deploy contínuo:** Organização do fluxo de deploy e testes locais para assegurar funcionamento do sistema.
* **Integração de tecnologias:** Necessidade de aprendizagem e integração rápida de diversos serviços e ferramentas AWS.

Todos os desafios foram superados em equipe, com aprendizado prático e colaboração.

---

## 📦 Como Utilizar o Sistema

### 1. Clone o repositório:

```bash
git clone https://github.com/Compass-pb-aws-2025-JUNHO/sprints-2-3-junho.git
```

### 2. Acesse a pasta do projeto:

```bash
cd sprints-2-3-junho
```

### 3. Troque para a branch do Squad 6:

```bash
git checkout squad-6
```

### 4. Instale as dependências:

```bash
npm install
```

### 5. Configure as variáveis no arquivo `.env`:

```bash
AWS_ACCESS_KEY_ID=sua_chave_de_acesso
AWS_SECRET_ACCESS_KEY=sua_chave_secreta
AWS_REGION=sua_regiao
S3_BUCKET_NAME=nome_do_bucket
```

### 6. Inicie a aplicação:

```bash
npm run dev
```

### 7. Acesse no navegador:

```bash
http://localhost:3000
```

---

## ☁️ Como Rodar via Docker na AWS EC2

1. Faça upload do projeto para sua instância EC2 (via SCP ou Git).
2. Acesse a EC2 via SSH e instale o Docker:

```bash
sudo amazon-linux-extras install docker
sudo service docker start
sudo usermod -a -G docker ec2-user
```

3. Faça logout e login novamente na EC2.
4. Construa a imagem Docker dentro do projeto:

```bash
docker build -t rss-api .
```

5. Execute o container com variáveis do `.env`:

```bash
docker run -d -p 3000:3000 --env-file .env rss-api
```

6. Acesse a API em:

```bash
http://IP-da-instancia:3000
```

---

## 👥 Autores

* [Agnes Ludmilla](https://github.com/agnesludmila)
* [Rafaela Bezerra](https://github.com/Rafa01B)
* [Rudhá Esmeraldo](https://github.com/rudhaesmeraldo)
* [Yuri Kiev](https://github.com/YuriKievBarreto)

---

## 📂 Estrutura de Pastas

```bash
squad-6/
│
├── app.js                 # Arquivo principal da API
├── package.json           # Dependências e scripts npm
├── Dockerfile             # Configuração para criação da imagem Docker
├── docker-compose.yml     # Orquestração dos containers
├── .env                   # Variáveis de ambiente (não versionado)
├── README.md              # Documentação do projeto
├── uploadS3.js            # Script para upload ao S3
│
├── controllers/           # Controladores da API
│   └── rssController.js
│
├── routes/                # Definição das rotas Express
│   └── rssRoute.js
│
├── services/              # Serviços auxiliares (AWS, tradução)
│   ├── s3Service.js
│   └── awsTranslate.js
│
├── public/                # Arquivos públicos (front-end estático)
│   ├── index.html
│   ├── script.js
│   └── style.css
│
└── data/                  # Dados JSON dos feeds RSS traduzidos
    ├── nasa.gov_aeronautics_feed_.json
    ├── nasa.gov_feeds_iotd-feed_.json
    └── nasa.gov_missions_station_feed_.json
```

---
