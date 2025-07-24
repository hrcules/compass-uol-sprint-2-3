# Dockerfile na raiz do projeto

FROM node:20

# Define diretório de trabalho dentro do container
WORKDIR /usr/src/app

# Copia apenas os arquivos do backend
COPY ./backend/package*.json ./

# Instala dependências do backend
RUN npm install

# Copia todo o conteúdo do backend para o container
COPY backend/ ./

# Expõe a porta usada pela aplicação
EXPOSE 3000

# Comando para iniciar o app
CMD ["node", "src/app.js"]
