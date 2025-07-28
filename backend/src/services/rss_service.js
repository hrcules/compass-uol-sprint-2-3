const fs = require('fs/promises');
const path = require('path');
const Parser = require('rss-parser');
const { enviarParaS3 } = require('./s3_service'); // Importar o serviço S3

const parser = new Parser();
const caminhoNoticias = path.join(__dirname, '../../data/noticias.json');
const URL_RSS = 'https://g1.globo.com/rss/g1/';

const MAX_NOTICIAS = 20;

let clientes = [];

const adicionarCliente = (cliente) => {
    clientes.push(cliente);
};

const removerCliente = (cliente) => {
    clientes = clientes.filter(c => c !== cliente);
};

const enviarNoticiasParaTodos = (noticias) => {
    const dadosFormatadosSSE = `data: ${JSON.stringify(noticias)}\n\n`;

    clientes.forEach(cliente => {
        cliente.write(dadosFormatadosSSE);
    });
};

const buscarEAtualizarNoticias = async () => {
    console.log('Buscando novas notícias do RSS...');
    try {
        const feed = await parser.parseURL(URL_RSS);
        const novasNoticias = feed.items.map(item => ({
            titulo: item.title,
            link: item.link,
            data: item.pubDate,
            resumo: item.contentSnippet ,
        }));

        let noticiasAntigas = [];
        try {
            const dadosAntigos = await fs.readFile(caminhoNoticias, 'utf-8');
            noticiasAntigas = JSON.parse(dadosAntigos);
        } catch (error) {
            console.log('Arquivo de notícias não encontrado. Criando um novo.');
        }

        const noticiasParaAdicionar = novasNoticias.filter(nova =>
            !noticiasAntigas.some(antiga => antiga.link === nova.link)
        );

        if (noticiasParaAdicionar.length > 0) {
            console.log(`\x1b[33mEncontradas ${noticiasParaAdicionar.length} novas notícias!\x1b[0m`);
            let todasNoticias = [...noticiasParaAdicionar, ...noticiasAntigas];

            if (todasNoticias.length > MAX_NOTICIAS) {
                console.log(`Limite de ${MAX_NOTICIAS} notícias atingido. Removendo as mais antigas.`);
                todasNoticias = todasNoticias.slice(0, MAX_NOTICIAS);
            }
            
            await fs.writeFile(caminhoNoticias, JSON.stringify(todasNoticias, null, 2));
            console.log(`Arquivo noticias.json atualizado. Total de notícias: ${todasNoticias.length}`);
            
            try {
                await enviarParaS3();
                console.log('\x1b[32m✅ Notícias enviadas para o S3 com sucesso!\x1b[0m');
            } catch (s3Error) {
                console.error('\x1b[31m❌ Erro ao enviar para o S3:\x1b[0m', s3Error);
            }
            
            enviarNoticiasParaTodos(noticiasParaAdicionar);
        } else {
            console.log('Nenhuma notícia nova encontrada.');
        }

    } catch (error) {
        console.error('Erro ao buscar ou processar o feed RSS:', error);
    }
};

const iniciarMonitoramentoRSS = () => {
    buscarEAtualizarNoticias();
    setInterval(buscarEAtualizarNoticias, 200000); 
};

module.exports = { iniciarMonitoramentoRSS, adicionarCliente, removerCliente, buscarEAtualizarNoticias };