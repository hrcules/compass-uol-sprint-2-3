const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();

const noticiaRoutes = require('./routes/noticia_routes');
const { iniciarMonitoramentoRSS, adicionarCliente, removerCliente } = require('./services/rss_service');

app.use(cors());
app.use(express.json());
app.use('/', noticiaRoutes);

// Rota de SSE
app.get('/events', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('Cache-Control', 'no-cache');
    res.flushHeaders();

    console.log('\x1b[32m✔ Novo cliente conectado para eventos SSE.\x1b[0m');

    adicionarCliente(res);

    res.write(':ok\n\n');

    req.on('close', () => {
        removerCliente(res);
        console.log('\x1b[31m✖ Cliente SSE desconectado.\x1b[0m');
    });
});

iniciarMonitoramentoRSS();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`\x1b[36mServidor rodando na porta ${PORT}\x1b[0m`);
    console.log(`\x1b[32m➡ Acesse: http://localhost:${PORT}\x1b[0m`);
});

module.exports = app;