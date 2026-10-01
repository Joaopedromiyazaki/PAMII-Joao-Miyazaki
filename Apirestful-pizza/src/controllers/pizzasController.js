const db = require('../config/db');
const { validarPizza, CATEGORIAS } = require('../validators/pizzasValidator');

// Listar todas as pizzas (com suporte a filtros opcionais por categoria, busca e destaque)
async function listarPizzas(req, res) {
  const { categoria, busca, destaque } = req.query;

  const [pizzas] = await db.query('SELECT * FROM pizzas');
  let resultado = pizzas;

  if (categoria && categoria !== 'Todas') {
    resultado = resultado.filter(p => p.categoria.toLowerCase() === categoria.toLowerCase());
  }

  if (busca) {
    const termo = busca.toLowerCase();
    resultado = resultado.filter(p =>
      p.nome.toLowerCase().includes(termo) ||
      (p.descricao && p.descricao.toLowerCase().includes(termo)) ||
      (p.ingredientes && p.ingredientes.toLowerCase().includes(termo))
    );
  }

  if (destaque !== undefined) {
    const ehDestaque = destaque === 'true' || destaque === '1';
    resultado = resultado.filter(p => Boolean(p.destaque) === ehDestaque);
  }

  res.json(resultado);
}

// Buscar uma pizza por ID
async function buscarPizza(req, res) {
  const id = req.params.id;
  const [linhas] = await db.query('SELECT * FROM pizzas WHERE id = ?', [id]);

  if (linhas.length === 0) {
    return res.status(404).json({ erro: 'Pizza não encontrada' });
  }

  res.json(linhas[0]);
}

// Criar uma nova pizza
async function criarPizza(req, res) {
  const erros = validarPizza(req.body);
  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  const {
    nome,
    descricao = '',
    categoria,
    preco,
    tamanho = 'Grande (8 fatias)',
    ingredientes = '',
    imagem_url = 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    destaque = 0
  } = req.body;

  const [resultado] = await db.query(
    'INSERT INTO pizzas (nome, descricao, categoria, preco, tamanho, ingredientes, imagem_url, destaque) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [nome, descricao, categoria, Number(preco), tamanho, ingredientes, imagem_url, destaque ? 1 : 0]
  );

  res.status(201).json({
    id: resultado.insertId,
    nome,
    descricao,
    categoria,
    preco: Number(preco),
    tamanho,
    ingredientes,
    imagem_url,
    destaque: destaque ? 1 : 0
  });
}

// Atualizar uma pizza existente
async function atualizarPizza(req, res) {
  const id = req.params.id;

  const erros = validarPizza(req.body);
  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  const {
    nome,
    descricao = '',
    categoria,
    preco,
    tamanho = 'Grande (8 fatias)',
    ingredientes = '',
    imagem_url = 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    destaque = 0
  } = req.body;

  const [resultado] = await db.query(
    'UPDATE pizzas SET nome = ?, descricao = ?, categoria = ?, preco = ?, tamanho = ?, ingredientes = ?, imagem_url = ?, destaque = ? WHERE id = ?',
    [nome, descricao, categoria, Number(preco), tamanho, ingredientes, imagem_url, destaque ? 1 : 0, id]
  );

  if (resultado.affectedRows === 0) {
    return res.status(404).json({ erro: 'Pizza não encontrada' });
  }

  res.json({
    id: Number(id),
    nome,
    descricao,
    categoria,
    preco: Number(preco),
    tamanho,
    ingredientes,
    imagem_url,
    destaque: destaque ? 1 : 0
  });
}

// Deletar uma pizza
async function deletarPizza(req, res) {
  const id = req.params.id;

  const [resultado] = await db.query('DELETE FROM pizzas WHERE id = ?', [id]);

  if (resultado.affectedRows === 0) {
    return res.status(404).json({ erro: 'Pizza não encontrada' });
  }

  res.status(204).send();
}

// Listar categorias disponíveis
function listarCategorias(req, res) {
  res.json(CATEGORIAS);
}

module.exports = {
  listarPizzas,
  buscarPizza,
  criarPizza,
  atualizarPizza,
  deletarPizza,
  listarCategorias
};
