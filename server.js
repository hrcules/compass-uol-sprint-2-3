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

app.get("/update-rss", async (req, res) => {
  await parseAndSaveToS3();
  res.send("Feed atualizado e enviado para o S3.");
});

app.listen(PORT, () => {
  console.log(` Servidor rodando na porta ${PORT}`);
});