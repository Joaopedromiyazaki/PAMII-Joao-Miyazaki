const db = require('../config/db');
const { validarCavalo } = require('../validators/cavalosValidator');

async function listarCavalos(req, res) {
  const [cavalos] = await db.query('SELECT * FROM cavalos');
  res.json(cavalos);
}

async function buscarCavalo(req, res) {
  const id = req.params.id;
  const [linhas] = await db.query('SELECT * FROM cavalos WHERE id = ?', [id]);

  if (linhas.length === 0) {
    return res.status(404).json({ erro: 'Cavalo não encontrado' });
  }

  res.json(linhas[0]);
}

async function criarCavalo(req, res) {
  const erros = validarCavalo(req.body);
  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  const { nome, pelagem, categoria, idade, numero_corridas } = req.body;

  const [resultado] = await db.query(
    'INSERT INTO cavalos (nome, pelagem, categoria, idade, numero_corridas) VALUES (?, ?, ?, ?, ?)',
    [nome, pelagem, categoria, idade, numero_corridas]
  );

  res.status(201).json({
    id: resultado.insertId,
    nome,
    pelagem,
    categoria,
    idade,
    numero_corridas,
  });
}

async function atualizarCavalo(req, res) {
  const id = req.params.id;

  const erros = validarCavalo(req.body);
  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  const { nome, pelagem, categoria, idade, numero_corridas } = req.body;

  const [resultado] = await db.query(
    'UPDATE cavalos SET nome = ?, pelagem = ?, categoria = ?, idade = ?, numero_corridas = ? WHERE id = ?',
    [nome, pelagem, categoria, idade, numero_corridas, id]
  );

  if (resultado.affectedRows === 0) {
    return res.status(404).json({ erro: 'Cavalo não encontrado' });
  }

  res.json({ id, nome, pelagem, categoria, idade, numero_corridas });
}

async function deletarCavalo(req, res) {
  const id = req.params.id;

  const [resultado] = await db.query('DELETE FROM cavalos WHERE id = ?', [id]);

  if (resultado.affectedRows === 0) {
    return res.status(404).json({ erro: 'Cavalo não encontrado' });
  }

  res.status(204).send();
}

module.exports = { listarCavalos, buscarCavalo, criarCavalo, atualizarCavalo, deletarCavalo };
