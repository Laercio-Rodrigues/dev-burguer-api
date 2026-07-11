import { Router } from 'express';
import multer from 'multer';
import CategoryController from './app/controllers/CategoryController.js';
import OrderController from './app/controllers/OrderController.js';
import ProductsController from './app/controllers/ProductsController.js';
import SessionController from './app/controllers/SessionController.js';
import CreatePaymentIntentController from './app/controllers/stripe/CreatePaymentIntentController.js'
import UserController from './app/controllers/UserController.js';
import adminMiddleware from './app/middlewares/admin.js';
import authMiddleware from './app/middlewares/auth.js';
import multerConfig from './config/multer.cjs';

// Métodos HTTP ->
/*
POST -> CRIAR
PUT/PATCH -> ATUALIZAR
GET -> BUSCAR, LISTAR
DELETE -> DELETAR
*/

const routes = new Router();

const upload = multer(multerConfig);

routes.post('/users', UserController.store); // Cadastro
routes.post('/sessions', SessionController.store); // Login


routes.use(authMiddleware); // será chamada por todas as rotas ABAIXO

routes.post(
  '/products',
  adminMiddleware,
  upload.single('file'),
  ProductsController.store,
);

routes.get('/products', ProductsController.index);

routes.put(
  '/products/:id',
  adminMiddleware,
  upload.single('file'),
  ProductsController.update,
);

routes.post(
  '/categories',
  adminMiddleware,
  upload.single('file'),
  CategoryController.store,
);

routes.put(
  '/categories/:id',
  adminMiddleware,
  upload.single('file'),
  CategoryController.update,
);

routes.get(
  '/categories', 
  CategoryController.index
);

routes.post('/Orders', OrderController.store);

routes.get('/Orders', OrderController.index);

routes.put('/orders/:id', adminMiddleware, OrderController.update);

routes.post('/create-payment-intent', CreatePaymentIntentController.store)

export default routes;
