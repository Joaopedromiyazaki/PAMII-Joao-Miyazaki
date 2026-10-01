# 🍕 API RESTful - Catálogo de Pizzas

API RESTful desenvolvida para o catálogo de pizzas na disciplina de **Programação de Aplicativos Mobile II (PAM II)**.

Construída seguindo a mesma arquitetura e lógica da API anterior (`Apirestful-cavalos`), com padrões profissionais de organização em camadas (Controllers, Routes, Validators, Middlewares e Config).

---

## 🛠️ Tecnologias Utilizadas
- **Node.js**: Ambiente de execução JavaScript.
- **Express**: Framework web minimalista e flexível.
- **MySQL2**: Driver de conexão com banco de dados MySQL com suporte a Promises e Pool.
- **Dotenv**: Gerenciamento de variáveis de ambiente.
- **CORS**: Habilitação de requisições cross-origin para consumo por aplicativos Mobile (React Native / Expo) e Web.
- **Nodemon**: Reinicialização automática do servidor durante o desenvolvimento.

---

## 📁 Estrutura de Pastas

```
Apirestful-pizza/
├── .env.example              # Exemplo de configuração de variáveis de ambiente
├── .env                      # Arquivo com configurações locais ativas
├── .gitignore                # Arquivos ignorados pelo Git
├── database.sql              # Script SQL com criação da base e tabela com dados de teste
├── package.json              # Dependências e scripts do projeto
├── README.md                 # Documentação da API
└── src/
    ├── config/
    │   └── db.js             # Pool de conexão MySQL com fallback em memória
    ├── controllers/
    │   └── pizzasController.js # Lógica de negócio das operações CRUD
    ├── middlewares/
    │   └── errorHandler.js   # Middleware de rota 404 e erros internos
    ├── routes/
    │   └── pizzasRoutes.js   # Definição dos endpoints REST
    ├── validators/
    │   └── pizzasValidator.js# Validação de dados de entrada da Pizza
    └── server.js             # Ponto de entrada da aplicação Express
```

---

## 🚀 Como Executar

### 1. Instalar as dependências
No diretório `Apirestful-pizza`:
```bash
npm install
```

### 2. (Opcional) Banco de Dados MySQL
Se você tiver o MySQL (WampServer, XAMPP ou MySQL Server) rodando:
1. Abra seu cliente MySQL (ex: phpMyAdmin, MySQL Workbench ou terminal).
2. Execute o arquivo `database.sql` para criar o banco `pizzaria` e a tabela `pizzas` com dados pré-cadastrados.
3. Se necessário, ajuste os dados de conexão no arquivo `.env`.

> 💡 **Nota Importante:** Caso o MySQL não esteja rodando no momento, a API possui um **Modo Fallback Inteligente** que carrega dados em memória automaticamente para que você possa desenvolver e testar o app imediatamente sem erros de conexão!

### 3. Iniciar o servidor
- Em modo de desenvolvimento (com recarregamento automático):
```bash
npm run dev
```

- Em modo normal:
```bash
npm start
```

O servidor iniciará por padrão em: `http://localhost:3000`

---

## 📡 Endpoints da API

| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/` | Boas-vindas e resumo dos endpoints |
| `GET` | `/pizzas` | Lista todas as pizzas (suporta filtros `?categoria=...` e `?busca=...`) |
| `GET` | `/pizzas/categorias` | Lista as categorias cadastradas |
| `GET` | `/pizzas/:id` | Retorna os detalhes de uma pizza específica |
| `POST` | `/pizzas` | Cadastra uma nova pizza |
| `PUT` | `/pizzas/:id` | Atualiza os dados de uma pizza existente |
| `DELETE` | `/pizzas/:id` | Remove uma pizza do catálogo |

### Exemplo de JSON para Cadastro (`POST /pizzas`):
```json
{
  "nome": "Quatro Queijos Gratinada",
  "descricao": "Mussarela, provolone, gorgonzola e catupiry legítimo.",
  "categoria": "Especial",
  "preco": 56.00,
  "tamanho": "Grande (8 fatias)",
  "ingredientes": "Mussarela, Catupiry, provolone, gorgonzola e orégano.",
  "imagem_url": "https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&w=800&q=80",
  "destaque": 1
}
```
