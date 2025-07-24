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