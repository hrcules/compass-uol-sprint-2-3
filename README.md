# 📡 Projeto Feed RSS — Sprint 2 e 3 | Compass UOL

API desenvolvida em Node.js, containerizada com Docker e integrada à AWS para buscar dados de um feed RSS(UOL), salvar em JSON no Amazon S3 e exibir via página web.

---
## 👥 Autores (Squad 5)
**João Matheus Alves Costa**

**Julio Cesar Morais Satyro**

**Ítalo Dias Dos Santos**

**Cauê Marques Martins Santos**

**Tayson Silva**

## 🛠️ Tecnologias Utilizadas

- Node.js
- Express
- Docker
- AWS S3 (armazenamento do JSON)
- AWS EC2 (execução na nuvem)
- dotenv (variáveis de ambiente)
- axios (requisições HTTP)
- fast-xml-parser (converter de RSS/XML)
- HTML/CSS/JS (frontend)
- Git e GitHub (controle de versão)

---

## 🧠 Objetivo do Projeto

Criar uma API funcional que:

1. Consuma dados de um feed RSS;
2. Converta para JSON formatado;
3. Armazene em um bucket S3 na aws;
4. Exiba as informações em uma página estática HTML;
5. Esteja containerizada com Docker para execução local ou via EC2.

---

## 🧩 Estrutura de Pastas

```text
/
|-- frontend/               # Pasta do frontend
|   `-- img/                # Armazena imagens estáticas
|       `-- background.jpg  # Imagem de fundo do site
|   `-- index.html          # Página principal HTML
|   `-- script.js           # Lógica JavaScript do frontend
|   `-- style.css           # Estilos CSS da aplicação
|
|-- services/               # Backend
|   `-- awsConfig.js        # Configurações do AWS SDK
|   `-- coletarRSS.js       # Lógica para buscar e parsear feeds RSS
|   `-- envioS3.js          # Upload de arquivos para o S3
|
|-- .dockerignore           # Arquivos que o Docker deve ignorar no build
|-- .gitignore              # Arquivos que o Git deve ignorar no versionamento
|-- Dockerfile              # Instruções para construir a imagem Docker
|-- README.md               # Documentação do projeto
|-- app.js                  # Aplicação principal (backend/Express)
|-- package-lock.json       
|-- package.json            # Metadados e dependências do projeto Node.js
```

## 📋 Requisitos para Execução do Projeto
- Node.js Instalado (Para o teste local)
- Docker instalado - Serve para montar a imagem e subir para o seu DockerHub
- Conta AWS - Crie um bucket no S3, e uma instância EC2 para dar o pull da imagem pelo DockerHub e fazer a execução.
