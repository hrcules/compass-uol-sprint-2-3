async function getExtractFeed() {
    const response = await fetch('/update-rss');
    const resultText = await response.text();
    alert('Conteúdo extraído com sucesso!');
}