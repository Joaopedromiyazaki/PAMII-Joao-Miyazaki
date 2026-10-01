const CATEGORIAS = ['Puro Sangue', 'Quarto de Milha', 'Árabe', 'Appaloosa', 'Paint'];

function validarCavalo(dados = {}) {
  const { nome, pelagem, categoria, idade, numero_corridas } = dados;
  const erros = [];

  if (typeof nome !== 'string' || nome.trim() === '') {
    erros.push('O nome é obrigatório');
  } else if (nome.length > 150) {
    erros.push('O nome deve ter no máximo 150 caracteres');
  }

  if (pelagem !== undefined && typeof pelagem !== 'string') {
    erros.push('A pelagem deve ser um texto');
  }

  if (categoria !== undefined && (typeof categoria !== 'string' || categoria.length > 50)) {
    erros.push('A categoria deve ser um texto de até 50 caracteres');
  }

  if (idade !== undefined && (!Number.isInteger(idade) || idade <= 0)) {
    erros.push('A idade deve ser um número inteiro maior que zero');
  }

  if (numero_corridas !== undefined && !CATEGORIAS.includes(numero_corridas)) {
    // numero_corridas é apenas um inteiro, não validamos por enum
  }

  if (numero_corridas !== undefined && (!Number.isInteger(numero_corridas) || numero_corridas < 0)) {
    erros.push('O número de corridas deve ser um inteiro não negativo');
  }

  return erros;
}

module.exports = { validarCavalo };
