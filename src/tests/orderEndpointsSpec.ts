import supertest from 'supertest';
import app from '../server';

const request = supertest(app);
let token: string;
let userId: number;
let orderId: number;
let productId: number;

describe('Order Endpoints', () => {
  beforeAll(async () => {
    // Create a user and get token
    const userResponse = await request.post('/users').send({
      first_name: 'OrderTest',
      last_name: 'User',
      password: 'password123',
    });
    token = userResponse.body.token;
    userId = userResponse.body.user.id;

    // Create a product for order tests
    const productResponse = await request
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Order Test Product',
        price: 50,
        category: 'Test',
      });
    productId = productResponse.body.id;

    // Create an order for the tests
    const orderResponse = await request
      .post('/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({ user_id: userId });
    orderId = orderResponse.body.id;
  });

  it('should create a new order with valid token', async () => {
    const response = await request
      .post('/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({ user_id: userId })
      .expect(200);

    expect(response.body.user_id).toBe(userId);
    expect(response.body.status).toBe('active');
  });

  it('should fail to create order without token', async () => {
    await request.post('/orders').send({ user_id: userId }).expect(401);
  });

  it('should add product to order', async () => {
    const response = await request
      .post(`/orders/${orderId}/products`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        product_id: productId,
        quantity: 2,
      })
      .expect(200);

    expect(response.body.order_id).toBe(orderId);
    expect(response.body.product_id).toBe(productId);
    expect(response.body.quantity).toBe(2);
  });

  it('should get current order by user', async () => {
    const response = await request
      .get(`/orders/user/${userId}/current`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body.status).toBe('active');
  });

  it('should fail to get current order without token', async () => {
    await request.get(`/orders/user/${userId}/current`).expect(401);
  });

  it('should get completed orders by user', async () => {
    const response = await request
      .get(`/orders/user/${userId}/completed`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should fail to get completed orders without token', async () => {
    await request.get(`/orders/user/${userId}/completed`).expect(401);
  });
});
