const CATEGORIAS = ['Tradicional', 'Especial', 'Vegetariana', 'Doce', 'Premium'];

function validarPizza(dados = {}) {
  const { nome, descricao, categoria, preco, tamanho, ingredientes, imagem_url, destaque } = dados;
  const erros = [];

  // Validação do Nome
  if (typeof nome !== 'string' || nome.trim() === '') {
    erros.push('O nome da pizza é obrigatório');
  } else if (nome.length > 150) {
    erros.push('O nome deve ter no máximo 150 caracteres');
  }

  // Validação da Descrição
  if (descricao !== undefined && typeof descricao !== 'string') {
    erros.push('A descrição deve ser um texto');
  } else if (descricao && descricao.length > 500) {
    erros.push('A descrição deve ter no máximo 500 caracteres');
  }

  // Validação da Categoria
  if (typeof categoria !== 'string' || categoria.trim() === '') {
    erros.push('A categoria é obrigatória');
  } else if (!CATEGORIAS.includes(categoria.trim())) {
    erros.push(`A categoria deve ser uma das seguintes: ${CATEGORIAS.join(', ')}`);
  }

  // Validação do Preço
  if (preco === undefined || preco === null) {
    erros.push('O preço é obrigatório');
  } else {
    const precoNum = Number(preco);
    if (isNaN(precoNum) || precoNum <= 0) {
      erros.push('O preço deve ser um valor numérico maior que zero');
    }
  }

  // Validação do Tamanho
  if (tamanho !== undefined && (typeof tamanho !== 'string' || tamanho.trim() === '')) {
    erros.push('O tamanho deve ser um texto válido');
  }

  // Validação dos Ingredientes
  if (ingredientes !== undefined && typeof ingredientes !== 'string') {
    erros.push('Os ingredientes devem ser informados em formato de texto');
  }

  // Validação da URL da imagem
  if (imagem_url !== undefined && typeof imagem_url !== 'string') {
    erros.push('A URL da imagem deve ser um texto');
  }

  // Validação de Destaque
  if (destaque !== undefined && typeof destaque !== 'boolean' && destaque !== 0 && destaque !== 1) {
    erros.push('O campo destaque deve ser booleano (true/false ou 0/1)');
  }

  return erros;
}

module.exports = { validarPizza, CATEGORIAS };
