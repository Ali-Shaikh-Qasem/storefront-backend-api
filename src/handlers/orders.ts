import express, { Request, Response } from 'express';
import { OrderStore } from '../models/order';
import { verifyAuthToken } from '../middleware/auth';

const store = new OrderStore();

const create = async (req: Request, res: Response) => {
  try {
    const { user_id } = req.body;
    const order = await store.create(user_id);
    res.json(order);
  } catch (err) {
    res.status(400).json(err);
  }
};

const getCurrentOrderByUser = async (req: Request, res: Response) => {
  try {
    const userId = parseInt(req.params.userId);
    const order = await store.getCurrentOrderByUser(userId);
    res.json(order);
  } catch (err) {
    res.status(400).json(err);
  }
};

const getCompletedOrdersByUser = async (req: Request, res: Response) => {
  try {
    const userId = parseInt(req.params.userId);
    const orders = await store.getCompletedOrdersByUser(userId);
    res.json(orders);
  } catch (err) {
    res.status(400).json(err);
  }
};

const addProduct = async (req: Request, res: Response) => {
  try {
    const orderId = parseInt(req.params.id);
    const { product_id, quantity } = req.body;
    const orderProduct = await store.addProduct(orderId, product_id, quantity);
    res.json(orderProduct);
  } catch (err) {
    res.status(400).json(err);
  }
};

const order_routes = (app: express.Application) => {
  app.post('/orders', verifyAuthToken, create);
  app.get('/orders/user/:userId/current', verifyAuthToken, getCurrentOrderByUser);
  app.get('/orders/user/:userId/completed', verifyAuthToken, getCompletedOrdersByUser);
  app.post('/orders/:id/products', verifyAuthToken, addProduct);
};

export default order_routes;
