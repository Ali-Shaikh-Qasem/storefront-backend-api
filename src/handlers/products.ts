import express, { Request, Response } from 'express';
import { ProductStore } from '../models/product';
import { verifyAuthToken } from '../middleware/auth';

const store = new ProductStore();

const index = async (_req: Request, res: Response) => {
  try {
    const products = await store.index();
    res.json(products);
  } catch (err) {
    res.status(400).json(err);
  }
};

const show = async (req: Request, res: Response) => {
  try {
    const product = await store.show(parseInt(req.params.id));
    res.json(product);
  } catch (err) {
    res.status(400).json(err);
  }
};

const create = async (req: Request, res: Response) => {
  try {
    const { name, price, category } = req.body;
    const product = await store.create({ name, price, category });
    res.json(product);
  } catch (err) {
    res.status(400).json(err);
  }
};

const getByCategory = async (req: Request, res: Response) => {
  try {
    const products = await store.getByCategory(req.params.category);
    res.json(products);
  } catch (err) {
    res.status(400).json(err);
  }
};

const getPopular = async (_req: Request, res: Response) => {
  try {
    const products = await store.getPopular(5);
    res.json(products);
  } catch (err) {
    res.status(400).json(err);
  }
};

const product_routes = (app: express.Application) => {
  app.get('/products', index);
  app.get('/products/popular', getPopular);
  app.get('/products/category/:category', getByCategory);
  app.get('/products/:id', show);
  app.post('/products', verifyAuthToken, create);
};

export default product_routes;
