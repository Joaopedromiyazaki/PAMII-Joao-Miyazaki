const express = require('express');
const router = express.Router();
const pizzasController = require('../controllers/pizzasController');

// Rota de listagem de categorias disponíveis
router.get('/categorias', pizzasController.listarCategorias);

// Rotas CRUD do Catálogo de Pizzas
router.get('/', pizzasController.listarPizzas);
router.post('/', pizzasController.criarPizza);
router.get('/:id', pizzasController.buscarPizza);
router.put('/:id', pizzasController.atualizarPizza);
router.delete('/:id', pizzasController.deletarPizza);

module.exports = router;
