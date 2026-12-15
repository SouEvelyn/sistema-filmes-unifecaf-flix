const express = require('express');
const router = express.Router();
const controller = require('../controllers/filmeController');

router.get('/controle-filmes/filme', controller.listar);
router.get('/controle-filmes/filme/:id', controller.buscar);
router.get('/controle-filmes/filtro/filme', controller.filtrar);

module.exports = router;
