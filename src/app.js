import cors from 'cors';
import express from 'express';
import fileRouteConfig from './config/fileRoutes.cjs';
import routes from './routes.js';
import 'dotenv/config';
const app = express();

// MELHORIA AQUI: Configuração robusta para liberar arquivos estáticos
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept']
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (_req, res) => {
  res.status(200).send('OK');
});

// Se o erro continuar nas rotas de arquivo, podemos aplicar o cors direto nelas também:
app.use('/product-file', cors(), fileRouteConfig);
app.use('/category-file', cors(), fileRouteConfig);

app.use(routes);

export default app;

// import cors from 'cors'
// import express from 'express';
// import fileRouteConfig from './config/fileRoutes.cjs';
// import routes from './routes.js';
// import 'dotenv/config'
// const app = express();

// app.use(cors())
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// app.get('/', (_req, res) => {
//   res.status(200).json({ status: 'ok' });
// });

// app.use('/product-file', fileRouteConfig);
// app.use('/category-file', fileRouteConfig);

// app.use(routes);

// export default app;
