const express = require('express');
const router = express.Router();
const { getNoticias } = require('../controllers/noticia_controller');

router.get('/noticias', getNoticias);

module.exports = router;
