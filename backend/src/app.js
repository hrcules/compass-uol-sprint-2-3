const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();

const noticiaRoutes = require('./routes/noticia_routes');
const { iniciarMonitoramentoRSS, adicionarCliente, removerCliente, buscarEAtualizarNoticias } = require('./services/rss_service');

app.use(cors());
app.use(express.json());

app.use('/frontend', express.static(path.join(__dirname, '../../frontend')));

app.use('/', noticiaRoutes);

app.get('/', (req, res) => {
    const html = `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Dashboard - Sistema de Notícias</title>
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #1b0f0fff 0%, #e01212ff 100%);
                min-height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            .container {
                background: white;
                padding: 40px;
                border-radius: 15px;
                box-shadow: 0 15px 35px rgba(0,0,0,0.1);
                text-align: center;
                max-width: 500px;
                width: 90%;
            }
            h1 {
                color: #333;
                margin-bottom: 30px;
                font-size: 2.2em;
            }
            .button-container {
                display: flex;
                flex-direction: column;
                gap: 20px;
                margin-top: 30px;
            }
            .btn {
                padding: 15px 25px;
                border: none;
                border-radius: 8px;
                font-size: 16px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                text-decoration: none;
                display: inline-block;
                color: white;
            }
            .btn-primary {
                background: linear-gradient(45deg, #ea6666ff, #a24b4bff);
            }
            .btn-success {
                background: linear-gradient(45deg, #56ab2f, #a8e6cf);
            }
            .btn-info {
                background: linear-gradient(45deg, #fe4f4fff, #fe0000ff);
            }
            .btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 25px rgba(0,0,0,0.15);
            }
            .btn:disabled {
                cursor: not-allowed;
                transform: none;
                box-shadow: none;
            }
            .description {
                color: #666;
                margin-bottom: 20px;
                line-height: 1.6;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🗞️ API de Notícias G1 (DASHBOARD)</h1>
            <p class="description">
                Bem-vindo ao dashboard do sistema de notícias RSS. 
                Escolha uma das opções abaixo para navegar:
            </p>
            <div class="button-container">
                <button class="btn btn-primary" onclick="buscarNoticias()">
                    📥 Buscar e Salvar Notícias
                </button>
                <a href="/noticias" class="btn btn-success">
                    📋 Ver Notícias (API)
                </a>
                <a href="/frontend/index.html" class="btn btn-info">
                    🌐 Ir para o Frontend
                </a>
            </div>
        </div>

        <script>
            async function buscarNoticias() {
                const button = document.querySelector('.btn-primary');
                const originalText = button.innerHTML;
                
                // Desabilitar o botão e mostrar carregamento
                button.disabled = true;
                button.innerHTML = '⏳ Buscando notícias...';
                button.style.opacity = '0.7';
                
                try {
                    const response = await fetch('/buscar-noticias', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        }
                    });
                    
                    const data = await response.json();
                    
                    if (data.success) {
                        let message = data.message;
                        if (data.timestamp) {
                            message += '\\n\\nHorario: ' + data.timestamp;
                        }
                        alert(message);
                        console.log('✅ Operação realizada com sucesso!');
                    } else {
                        alert('❌ ' + data.message);
                        console.error('❌ Falha na operação:', data.message);
                    }
                } catch (error) {
                    alert('❌ Erro ao buscar notícias: ' + error.message);
                    console.error('Erro na requisição:', error);
                } finally {
                    // Reabilitar o botão
                    button.disabled = false;
                    button.innerHTML = originalText;
                    button.style.opacity = '1';
                }
            }
        </script>
    </body>
    </html>
    `;
    res.send(html);
});

app.post('/buscar-noticias', async (req, res) => {
    try {
        await buscarEAtualizarNoticias();
        res.json({ 
            success: true, 
            message: '✅ Busca concluída! Notícias atualizadas com sucesso.',
            timestamp: new Date().toLocaleString('pt-BR')
        });
    } catch (error) {
        console.error('Erro ao buscar notícias:', error);
        res.status(500).json({ 
            success: false, 
            message: '❌ Falha na busca: ' + error.message 
        });
    }
});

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