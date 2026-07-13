import cors from 'cors';
import express from 'express';
import fileRouteConfig from './config/fileRoutes.cjs';
import routes from './routes.js';
import 'dotenv/config';
const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (_req, res) => {
  res.status(200).send('OK');
});

app.use('/product-file', fileRouteConfig);
app.use('/category-file', fileRouteConfig);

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
