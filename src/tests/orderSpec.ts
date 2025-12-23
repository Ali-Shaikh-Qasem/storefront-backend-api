import { OrderStore } from '../models/order';
import { UserStore } from '../models/user';
import { ProductStore } from '../models/product';
import { User, Product } from '../types';

const orderStore = new OrderStore();
const userStore = new UserStore();
const productStore = new ProductStore();

describe('Order Model', () => {
  let testUserId: number;
  let testProductId: number;

  beforeAll(async () => {
    // Create a test user
    const user: User = {
      first_name: 'OrderTest',
      last_name: 'User',
      password: 'testpass',
    };
    const createdUser = await userStore.create(user);
    testUserId = createdUser.id as number;

    // Create a test product
    const product: Product = {
      name: 'Test Order Product',
      price: 50,
    };
    const createdProduct = await productStore.create(product);
    testProductId = createdProduct.id as number;
  });

  it('should have a create method', () => {
    expect(orderStore.create).toBeDefined();
  });

  it('should have a show method', () => {
    expect(orderStore.show).toBeDefined();
  });

  it('should have a getCurrentOrderByUser method', () => {
    expect(orderStore.getCurrentOrderByUser).toBeDefined();
  });

  it('should have a getCompletedOrdersByUser method', () => {
    expect(orderStore.getCompletedOrdersByUser).toBeDefined();
  });

  it('should have an addProduct method', () => {
    expect(orderStore.addProduct).toBeDefined();
  });

  it('should have an updateOrderStatus method', () => {
    expect(orderStore.updateOrderStatus).toBeDefined();
  });

  it('create method should add an order', async () => {
    const result = await orderStore.create(testUserId);

    expect(result.user_id).toBe(testUserId);
    expect(result.status).toBe('active');
    expect(result.id).toBeDefined();
  });

  it('show method should return the correct order', async () => {
    const order = await orderStore.create(testUserId);
    const result = await orderStore.show(order.id as number);

    expect(result.id).toBe(order.id);
    expect(result.user_id).toBe(testUserId);
  });

  it('getCurrentOrderByUser method should return active order', async () => {
    const order = await orderStore.create(testUserId);
    const result = await orderStore.getCurrentOrderByUser(testUserId);

    expect(result).not.toBeNull();
    expect(result?.status).toBe('active');
    expect(result?.user_id).toBe(testUserId);
  });

  it('addProduct method should add a product to an order', async () => {
    const order = await orderStore.create(testUserId);
    const result = await orderStore.addProduct(
      order.id as number,
      testProductId,
      5
    );

    expect(result.order_id).toBe(order.id as number);
    expect(result.product_id).toBe(testProductId);
    expect(result.quantity).toBe(5);
  });

  it('updateOrderStatus method should change order status', async () => {
    const order = await orderStore.create(testUserId);
    const result = await orderStore.updateOrderStatus(
      order.id as number,
      'complete'
    );

    expect(result.status).toBe('complete');
  });

  it('getCompletedOrdersByUser method should return completed orders', async () => {
    const order = await orderStore.create(testUserId);
    await orderStore.updateOrderStatus(order.id as number, 'complete');

    const result = await orderStore.getCompletedOrdersByUser(testUserId);
    expect(result.length).toBeGreaterThanOrEqual(1);
  });

  it('addProduct should not add to completed order', async () => {
    const order = await orderStore.create(testUserId);
    await orderStore.updateOrderStatus(order.id as number, 'complete');

    try {
      await orderStore.addProduct(order.id as number, testProductId, 3);
      fail('Should have thrown an error');
    } catch (err) {
      expect(err).toBeDefined();
    }
  });
});
