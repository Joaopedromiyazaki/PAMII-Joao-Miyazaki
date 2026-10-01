const mysql = require('mysql2/promise');

// Dados iniciais para fallback caso o MySQL local não esteja ativo
let pizzasMock = [
  {
    id: 1,
    nome: 'Margherita Especial',
    descricao: 'A clássica italiana com molho artesanal de tomate pelado, mussarela de búfala fresca, manjericão e fio de azeite.',
    categoria: 'Tradicional',
    preco: 49.90,
    tamanho: 'Grande (8 fatias)',
    ingredientes: 'Molho de tomate pelado, mussarela de búfala, manjericão fresco, azeite extra virgem e orégano.',
    imagem_url: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80',
    destaque: 1
  },
  {
    id: 2,
    nome: 'Calabresa Artesanal',
    descricao: 'Fatias finas de calabresa defumada de primeira linha com cebola roxa marinada e azeitonas pretas.',
    categoria: 'Tradicional',
    preco: 45.00,
    tamanho: 'Grande (8 fatias)',
    ingredientes: 'Molho de tomate rústico, fatias de calabresa defumada, anéis de cebola roxa, azeitonas azapa e orégano.',
    imagem_url: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80',
    destaque: 1
  },
  {
    id: 3,
    nome: 'Quatro Queijos Gratinada',
    descricao: 'Combinação perfeita de mussarela, provolone defumado, gorgonzola cremoso e catupiry original.',
    categoria: 'Especial',
    preco: 56.00,
    tamanho: 'Grande (8 fatias)',
    ingredientes: 'Mussarela especial, requeijão Catupiry legítimo, provolone defumado, queijo gorgonzola e orégano.',
    imagem_url: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&w=800&q=80',
    destaque: 1
  },
  {
    id: 4,
    nome: 'Frango com Catupiry Dourado',
    descricao: 'Peito de frango finamente desfiado e temperado com ervas finas, coberto generosamente com Catupiry.',
    categoria: 'Tradicional',
    preco: 52.90,
    tamanho: 'Grande (8 fatias)',
    ingredientes: 'Molho de tomate, peito de frango desfiado temperado, Catupiry original, milho verde e orégano.',
    imagem_url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    destaque: 0
  },
  {
    id: 5,
    nome: 'Vegetariana Mediterrânea',
    descricao: 'Mix leve e saboroso de abobrinha grelhada, berinjela, champignon fresco, palmito e tomate seco.',
    categoria: 'Vegetariana',
    preco: 54.50,
    tamanho: 'Grande (8 fatias)',
    ingredientes: 'Molho de tomate italiano, mussarela light, abobrinha, champignon laminado, tomate seco e manjericão.',
    imagem_url: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=800&q=80',
    destaque: 0
  },
  {
    id: 6,
    nome: 'Pepperoni Supreme',
    descricao: 'Camada dupla de pepperoni importado bem crocante com mussarela derretida e toque de pimenta calabresa.',
    categoria: 'Especial',
    preco: 59.90,
    tamanho: 'Grande (8 fatias)',
    ingredientes: 'Molho de tomate especial, queijo mussarela, fatias crocantes de pepperoni e orégano.',
    imagem_url: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80',
    destaque: 1
  },
  {
    id: 7,
    nome: 'Portuguesa Completa',
    descricao: 'Receita tradicional com presunto magro cozido, ovos cozidos fatiados, cebola, ervilha e azeitonas pretas.',
    categoria: 'Tradicional',
    preco: 48.00,
    tamanho: 'Grande (8 fatias)',
    ingredientes: 'Molho de tomate, mussarela, presunto cozido, ovos picados, cebola, ervilha fresca e azeitonas.',
    imagem_url: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=800&q=80',
    destaque: 0
  },
  {
    id: 8,
    nome: 'Nutella com Morango',
    descricao: 'Massa leve crocante com farta camada de Nutella original, morangos frescos e raspas de chocolate branco.',
    categoria: 'Doce',
    preco: 46.00,
    tamanho: 'Média (6 fatias)',
    ingredientes: 'Creme de avelã Nutella autêntico, morangos selecionados, chocolate branco ralado e leite condensado.',
    imagem_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    destaque: 1
  }
];

let proximoId = 9;
let mysqlConectado = false;
let pool = null;

try {
  pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'pizzaria',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });
} catch (err) {
  console.warn('⚠️ Não foi possível instanciar o pool MySQL:', err.message);
}

// Testa a conexão logo no início
(async () => {
  if (!pool) return;
  try {
    const conn = await pool.getConnection();
    mysqlConectado = true;
    console.log('✅ Conexão com o banco de dados MySQL realizada com sucesso!');
    conn.release();
  } catch (err) {
    mysqlConectado = false;
    console.log('ℹ️ Servidor MySQL não detectado (ou banco "pizzaria" ainda não importado).');
    console.log('💡 Modo Fallback Ativado: Os dados de pizzas estão rodando em memória perfeitamente para testes e desenvolvimento!');
  }
})();

// Wrapper compatível com o retorno padrão [rows] = await db.query(sql, params)
const db = {
  async query(sql, params = []) {
    if (mysqlConectado && pool) {
      try {
        return await pool.query(sql, params);
      } catch (err) {
        console.warn('⚠️ Erro ao executar query no MySQL, usando fallback em memória:', err.message);
        mysqlConectado = false;
      }
    }

    // Emulador em memória para testes imediatos sem MySQL
    const sqlNormalizado = sql.trim().toUpperCase();

    // SELECT ALL
    if (sqlNormalizado.startsWith('SELECT * FROM PIZZAS WHERE ID =')) {
      const id = Number(params[0]);
      const pizza = pizzasMock.find(p => p.id === id);
      return [pizza ? [pizza] : []];
    }

    if (sqlNormalizado.startsWith('SELECT * FROM PIZZAS')) {
      return [[...pizzasMock]];
    }

    // INSERT
    if (sqlNormalizado.startsWith('INSERT INTO PIZZAS')) {
      const [nome, descricao, categoria, preco, tamanho, ingredientes, imagem_url, destaque] = params;
      const novaPizza = {
        id: proximoId++,
        nome,
        descricao: descricao || '',
        categoria,
        preco: Number(preco),
        tamanho: tamanho || 'Grande (8 fatias)',
        ingredientes: ingredientes || '',
        imagem_url: imagem_url || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
        destaque: destaque ? 1 : 0
      };
      pizzasMock.push(novaPizza);
      return [{ insertId: novaPizza.id, affectedRows: 1 }];
    }

    // UPDATE
    if (sqlNormalizado.startsWith('UPDATE PIZZAS SET')) {
      // params: [nome, descricao, categoria, preco, tamanho, ingredientes, imagem_url, destaque, id]
      const id = Number(params[params.length - 1]);
      const index = pizzasMock.findIndex(p => p.id === id);
      if (index === -1) {
        return [{ affectedRows: 0 }];
      }
      pizzasMock[index] = {
        ...pizzasMock[index],
        nome: params[0],
        descricao: params[1],
        categoria: params[2],
        preco: Number(params[3]),
        tamanho: params[4],
        ingredientes: params[5],
        imagem_url: params[6],
        destaque: params[7] ? 1 : 0
      };
      return [{ affectedRows: 1 }];
    }

    // DELETE
    if (sqlNormalizado.startsWith('DELETE FROM PIZZAS WHERE ID =')) {
      const id = Number(params[0]);
      const index = pizzasMock.findIndex(p => p.id === id);
      if (index === -1) {
        return [{ affectedRows: 0 }];
      }
      pizzasMock.splice(index, 1);
      return [{ affectedRows: 1 }];
    }

    return [[]];
  }
};

module.exports = db;
