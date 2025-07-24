async function getExtractFeed() {
    const response = await fetch('/update-rss');
    const resultText = await response.text();
    alert('Conteúdo extraído com sucesso!');
}

async function getLatestFeedDate() {
    const response = await fetch('/latest-date');
    const data = await response.json();
    document.getElementById('feed-date').innerHTML = `
        <strong>Data mais recente:</strong> ${new Date(data.mostRecentDate).toLocaleString()}
    `;
}

async function downloadEditalContents() {
    const response = await fetch('/edital-texts');

    if (!response.ok) {
        throw new Error(`Erro HTTP ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data.textos) || data.textos.length === 0) {
        alert('Nenhum conteúdo com "edital" foi encontrado.');
        return;
    }

    const textoFinal = data.textos
        .map((t, i) => `🔹 Conteúdo ${i + 1}:\n${t}\n`)
        .join('\n---\n\n');

    const blob = new Blob([textoFinal], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'conteudos_edital.txt';
    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    alert('Arquivo gerado com sucesso!');
}