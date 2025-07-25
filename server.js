const { parseAndSaveToS3 } = require("./services/rssService");
const { getFeedFromS3 } = require("./services/s3Service");
const express = require("express");
const path = require("path");
const compression = require("compression");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8080;

app.use(compression());
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  next();
});

app.get("/latest-date", async (req, res) => {
  const feed = await getFeedFromS3();
  const items = feed.items || [];
  const mostRecentDate = items
    .map(item => new Date(item.pubDate))
    .reduce((latest, current) => current > latest ? current : latest);

  res.json({
    mostRecentDate: mostRecentDate.toISOString(),
  });
});

app.get("/update-rss", async (req, res) => {
  await parseAndSaveToS3();
  res.send("Feed atualizado e enviado para o S3.");
});

app.get("/edital-texts", async (req, res) => {
  const feed = await getFeedFromS3();
  const items = feed.items || [];
  const textosComEdital = items
    .filter(item =>
      item.contentText &&
      item.contentText.toLowerCase().includes("edital")
    )
    .map(item => item.contentText);

  res.json({
    count: textosComEdital.length,
    textos: textosComEdital,
  });
});

app.get("/search", async (req, res) => {
  const termo = req.query.termo?.toLowerCase();
  if (!termo) {
    return res.status(400).json({ error: "Termo de busca é obrigatório." });
  }

  try {
    const feed = await getFeedFromS3();
    const items = feed.items || [];

    const resultados = items.filter(item =>
      item.contentText?.toLowerCase().includes(termo) ||
      item.title?.toLowerCase().includes(termo)
    );

    res.json({
      count: resultados.length,
      resultados,
    });
  } catch (error) {
    console.error("Erro ao consultar por termo:", error);
    res.status(500).json({ error: "Erro interno no servidor." });
  }
});

app.listen(PORT, () => {
  console.log(` Servidor rodando na porta ${PORT}`);
});