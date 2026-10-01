require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pizzasRoutes = require('./routes/pizzasRoutes');
const { rotaNaoEncontrada, errorHandler } = require('./middlewares/errorHandler');

const app = express();

// Habilita CORS para permitir que aplicativos mobile e web consumam a API
app.use(cors());

// Habilita o parse de requisições com corpo em JSON
app.use(express.json());

// Rota raiz de boas-vindas e documentação básica
app.get('/', (req, res) => {
  res.json({
    message: '🍕 API RESTful do Catálogo de Pizzas funcionando!',
    projeto: 'Programação de Aplicativos Mobile II (PAM II)',
    rotas: {
      listar_pizzas: 'GET /pizzas',
      buscar_pizza: 'GET /pizzas/:id',
      criar_pizza: 'POST /pizzas',
      atualizar_pizza: 'PUT /pizzas/:id',
      deletar_pizza: 'DELETE /pizzas/:id',
      listar_categorias: 'GET /pizzas/categorias'
    }
  });
});

// Vincula as rotas de pizzas
app.use('/pizzas', pizzasRoutes);

// Middlewares de tratamento de erros
app.use(rotaNaoEncontrada);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🍕 Servidor da API de Pizzas rodando com sucesso na porta ${PORT}`);
  console.log(`➡️  Endpoint principal: http://localhost:${PORT}/pizzas`);
});
