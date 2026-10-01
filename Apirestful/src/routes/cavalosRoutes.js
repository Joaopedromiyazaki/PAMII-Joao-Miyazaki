const express = require('express');
const router = express.Router();
const cavalosController = require('../controllers/cavalosController');

router.get('/', cavalosController.listarCavalos);
router.post('/', cavalosController.criarCavalo);
router.get('/:id', cavalosController.buscarCavalo);
router.put('/:id', cavalosController.atualizarCavalo);
router.delete('/:id', cavalosController.deletarCavalo);

module.exports = router;
