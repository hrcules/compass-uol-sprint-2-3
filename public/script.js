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

async function searchByTerm() {
  const termo = document.getElementById("termoBusca").value.trim();
  const resultsContainer = document.getElementById("resultadosBusca");
  const resultsBlock = document.getElementById("bloco-resultados");

  resultsContainer.innerHTML = "";
  resultsBlock.style.display = "none";

  if (!termo) {
    alert("Digite um termo para buscar.");
    return;
  }

  try {
    const response = await fetch(`/search?termo=${encodeURIComponent(termo)}`);
    if (!response.ok) throw new Error("Erro ao buscar");

    const data = await response.json();

    if (data.count === 0) {
      resultsContainer.innerHTML = '<p><strong>Nenhum resultado encontrado.</strong></p>';
      resultsBlock.style.display = "block"; // mostra mesmo sem resultados
      return;
    }

    const list = data.resultados
      .map(
        (item) => `
          <div class="resultado-item">
            <h4>${item.title}</h4>
            <small><em>${new Date(item.pubDate).toLocaleString("pt-BR")}</em></small>
            <p>${item.contentText}</p>
            <hr>
          </div>
        `
      )
      .join("");

    resultsContainer.innerHTML = `<h4>Resultados encontrados: ${data.count}</h4>${list}`;
    resultsBlock.style.display = "flex"; // mostra o container externo
  } catch (error) {
    console.error("Erro ao buscar por termo:", error);
    resultsContainer.innerHTML = '<p><strong>Erro ao buscar os dados.</strong></p>';
    resultsBlock.style.display = "block";
  }
}

