# DevBurguer API

API de uma hamburgueria: cadastro e login de clientes, cardápio com produtos e categorias, pedidos e pagamento com Stripe. É o back-end da [DevBurguer Interface](https://github.com/Laercio-Rodrigues/devburguer-interface).

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=flat-square&logo=stripe&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

## Funcionalidades

- Cadastro de usuários e login com **JWT**, com validação dos dados por **Yup**
- **Perfil de administrador**: só ele cria e edita produtos, categorias e status de pedidos
- Produtos e categorias com **upload de imagem** (Multer), servidas pela própria API
- Produtos em **oferta** para destacar na loja
- **Pedidos** gravados no MongoDB, com status: realizado, em preparação, pronto, a caminho e entregue
- **Pagamento** com Stripe (Payment Intent)

## Tecnologias

Node.js · Express · Sequelize (PostgreSQL) · Mongoose (MongoDB) · JWT · bcrypt · Yup · Multer · Stripe · Biome · Docker

**Por que dois bancos?** Usuários, produtos e categorias têm relações fixas e ficam no PostgreSQL. Os pedidos guardam uma cópia dos itens no momento da compra, um documento que combina com o MongoDB.

## Como rodar

Pré-requisitos: Node.js LTS, PostgreSQL e MongoDB (local ou em Docker).

```bash
npm install
# crie o arquivo .env com as variáveis abaixo
npx sequelize-cli db:migrate
npm run dev               # http://localhost:3001
```

Com Docker:

```bash
docker build -t dev-burguer-api .
docker run --env-file .env -p 3001:3001 dev-burguer-api
```

O container roda as migrations antes de subir a API.

## Variáveis de ambiente

| Variável | Para que serve |
| --- | --- |
| `PORT` | Porta da API (padrão `3001`) |
| `CORS_ORIGIN` | Endereço do front-end liberado no CORS |
| `BACKEND_URL` | Endereço público da API, usado para montar a URL das imagens |
| `DB_DIALECT`, `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_DATABASE` | Conexão com o PostgreSQL |
| `MONGO_URL` | Conexão com o MongoDB |
| `STRIPE_SECRET_KEY` | Chave secreta do Stripe (use a de teste, `sk_test_...`) |

## Rotas

| Método | Rota | Acesso |
| --- | --- | --- |
| `POST` | `/users` | Público (cadastro) |
| `POST` | `/sessions` | Público (login) |
| `GET` | `/products`, `/categories` | Logado |
| `POST` / `PUT` | `/products`, `/products/:id` | Admin (com imagem) |
| `POST` / `PUT` | `/categories`, `/categories/:id` | Admin (com imagem) |
| `POST` / `GET` | `/orders` | Logado |
| `PUT` | `/orders/:id` | Admin (muda o status) |
| `POST` | `/create-payment-intent` | Logado |
| `GET` | `/product-file/:arquivo`, `/category-file/:arquivo` | Imagens |

## Estrutura

```
src/
  app.js, server.js      configuração do Express e inicialização
  routes.js              todas as rotas
  app/controllers/       regras de cada recurso (inclui Stripe)
  app/middlewares/       autenticação JWT e checagem de admin
  app/models/            modelos Sequelize: User, Products, Category
  app/schemas/           schema Mongoose do pedido
  database/migrations/   migrations do PostgreSQL
  config/                banco, JWT e Multer
```

---

Projeto desenvolvido na formação Full Stack da DevClub, por [Laércio Rodrigues](https://github.com/Laercio-Rodrigues) · [LinkedIn](https://www.linkedin.com/in/laerrciorodriguess)
