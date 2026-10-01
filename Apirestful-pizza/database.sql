-- ===================================================
-- Script de Criação do Banco de Dados e Tabela de Pizzas
-- Disciplina: Programação de Aplicativos Mobile II (PAM II)
-- Aluno: João Pedro Miyazaki
-- ===================================================

CREATE DATABASE IF NOT EXISTS pizzaria CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pizzaria;

CREATE TABLE IF NOT EXISTS pizzas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  descricao TEXT,
  categoria VARCHAR(50) NOT NULL,
  preco DECIMAL(10, 2) NOT NULL,
  tamanho VARCHAR(50) DEFAULT 'Grande (8 fatias)',
  ingredientes TEXT,
  imagem_url VARCHAR(500),
  destaque TINYINT(1) DEFAULT 0,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserção de dados iniciais para demonstração
INSERT INTO pizzas (nome, descricao, categoria, preco, tamanho, ingredientes, imagem_url, destaque) VALUES
(
  'Margherita Especial',
  'A clássica italiana com molho artesanal de tomate pelado, mussarela de búfala fresca, manjericão e fio de azeite.',
  'Tradicional',
  49.90,
  'Grande (8 fatias)',
  'Molho de tomate pelado, mussarela de búfala, manjericão fresco, azeite extra virgem e orégano.',
  'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80',
  1
),
(
  'Calabresa Artesanal',
  'Fatias finas de calabresa defumada de primeira linha com cebola roxa marinada e azeitonas pretas.',
  'Tradicional',
  45.00,
  'Grande (8 fatias)',
  'Molho de tomate rústico, fatias de calabresa defumada, anéis de cebola roxa, azeitonas azapa e orégano.',
  'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80',
  1
),
(
  'Quatro Queijos Gratinada',
  'Combinação perfeita de mussarela, provolone defumado, gorgonzola cremoso e catupiry original.',
  'Especial',
  56.00,
  'Grande (8 fatias)',
  'Mussarela especial, requeijão Catupiry legítimo, provolone defumado, queijo gorgonzola e orégano.',
  'https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&w=800&q=80',
  1
),
(
  'Frango com Catupiry Dourado',
  'Peito de frango finamente desfiado e temperado com ervas finas, coberto generosamente com Catupiry.',
  'Tradicional',
  52.90,
  'Grande (8 fatias)',
  'Molho de tomate, peito de frango desfiado temperado, Catupiry original, milho verde e orégano.',
  'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
  0
),
(
  'Vegetariana Mediterrânea',
  'Mix leve e saboroso de abobrinha grelhada, berinjela, champignon fresco, palmito e tomate seco.',
  'Vegetariana',
  54.50,
  'Grande (8 fatias)',
  'Molho de tomate italiano, mussarela light, abobrinha, champignon laminado, tomate seco e manjericão.',
  'https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=800&q=80',
  0
),
(
  'Pepperoni Supreme',
  'Camada dupla de pepperoni importado bem crocante com mussarela derretida e toque de pimenta calabresa.',
  'Especial',
  59.90,
  'Grande (8 fatias)',
  'Molho de tomate especial, queijo mussarela, fatias crocantes de pepperoni e orégano.',
  'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80',
  1
),
(
  'Portuguesa Completa',
  'Receita tradicional com presunto magro cozido, ovos cozidos fatiados, cebola, ervilha e azeitonas pretas.',
  'Tradicional',
  48.00,
  'Grande (8 fatias)',
  'Molho de tomate, mussarela, presunto cozido, ovos picados, cebola, ervilha fresca e azeitonas.',
  'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=800&q=80',
  0
),
(
  'Nutella com Morango',
  'Massa leve crocante com farta camada de Nutella original, morangos frescos e raspas de chocolate branco.',
  'Doce',
  46.00,
  'Média (6 fatias)',
  'Creme de avelã Nutella autêntico, morangos selecionados, chocolate branco ralado e leite condensado.',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
  1
);
