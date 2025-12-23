import client from '../database';
import { Order, OrderProduct } from '../types';

export class OrderStore {
  async create(userId: number): Promise<Order> {
    try {
      const conn = await client.connect();
      const sql =
        'INSERT INTO orders (user_id, status) VALUES($1, $2) RETURNING *';
      const result = await conn.query(sql, [userId, 'active']);
      conn.release();
      return result.rows[0];
    } catch (err) {
      throw new Error(`Cannot create order: ${err}`);
    }
  }

  async show(id: number): Promise<Order> {
    try {
      const conn = await client.connect();
      const sql = 'SELECT * FROM orders WHERE id=($1)';
      const result = await conn.query(sql, [id]);
      conn.release();
      return result.rows[0];
    } catch (err) {
      throw new Error(`Cannot find order ${id}: ${err}`);
    }
  }

  async getCurrentOrderByUser(userId: number): Promise<Order | null> {
    try {
      const conn = await client.connect();
      const sql =
        'SELECT * FROM orders WHERE user_id=($1) AND status=$2 ORDER BY id DESC LIMIT 1';
      const result = await conn.query(sql, [userId, 'active']);
      conn.release();
      return result.rows[0] || null;
    } catch (err) {
      throw new Error(`Cannot get current order for user ${userId}: ${err}`);
    }
  }

  async getCompletedOrdersByUser(userId: number): Promise<Order[]> {
    try {
      const conn = await client.connect();
      const sql =
        'SELECT * FROM orders WHERE user_id=($1) AND status=$2 ORDER BY id DESC';
      const result = await conn.query(sql, [userId, 'complete']);
      conn.release();
      return result.rows;
    } catch (err) {
      throw new Error(
        `Cannot get completed orders for user ${userId}: ${err}`
      );
    }
  }

  async addProduct(
    orderId: number,
    productId: number,
    quantity: number
  ): Promise<OrderProduct> {
    try {
      // Check if order is active
      const orderSql = 'SELECT status FROM orders WHERE id=($1)';
      const conn = await client.connect();
      const orderResult = await conn.query(orderSql, [orderId]);

      if (orderResult.rows.length === 0) {
        conn.release();
        throw new Error(`Order ${orderId} not found`);
      }

      if (orderResult.rows[0].status !== 'active') {
        conn.release();
        throw new Error(
          `Cannot add product to order ${orderId} because order is ${orderResult.rows[0].status}`
        );
      }

      const sql =
        'INSERT INTO order_products (order_id, product_id, quantity) VALUES($1, $2, $3) RETURNING *';
      const result = await conn.query(sql, [orderId, productId, quantity]);
      conn.release();
      return result.rows[0];
    } catch (err) {
      throw new Error(`Cannot add product to order: ${err}`);
    }
  }

  async updateOrderStatus(
    orderId: number,
    status: string
  ): Promise<Order> {
    try {
      const conn = await client.connect();
      const sql = 'UPDATE orders SET status=($1) WHERE id=($2) RETURNING *';
      const result = await conn.query(sql, [status, orderId]);
      conn.release();
      return result.rows[0];
    } catch (err) {
      throw new Error(`Cannot update order status: ${err}`);
    }
  }
}
