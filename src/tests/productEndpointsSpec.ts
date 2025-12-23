import supertest from 'supertest';
import app from '../server';

const request = supertest(app);
let token: string;

describe('Product Endpoints', () => {
  beforeAll(async () => {
    // Create a user and get token for protected routes
    const response = await request.post('/users').send({
      first_name: 'ProductTest',
      last_name: 'User',
      password: 'password123',
    });
    token = response.body.token;
  });

  it('should create a new product with valid token', async () => {
    const response = await request
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Test Product',
        price: 100,
        category: 'Electronics',
      })
      .expect(200);

    expect(response.body.name).toBe('Test Product');
    expect(response.body.price).toBe(100);
  });

  it('should fail to create product without token', async () => {
    await request
      .post('/products')
      .send({
        name: 'Test Product',
        price: 100,
      })
      .expect(401);
  });

  it('should get all products', async () => {
    const response = await request.get('/products').expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  it('should get a specific product', async () => {
    const response = await request.get('/products/1').expect(200);

    expect(response.body).toBeDefined();
    expect(response.body.id).toBe(1);
  });

  it('should get products by category', async () => {
    const response = await request
      .get('/products/category/Electronics')
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should get popular products', async () => {
    const response = await request.get('/products/popular').expect(200);

    expect(Array.isArray(response.body)).toBe(true);
  });
});
