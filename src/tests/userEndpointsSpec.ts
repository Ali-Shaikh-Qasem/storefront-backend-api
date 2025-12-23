import supertest from 'supertest';
import app from '../server';

const request = supertest(app);
let token: string;
let userId: number;

describe('User Endpoints', () => {
  beforeAll(async () => {
    // Create a user and get token for authenticated tests
    const response = await request.post('/users').send({
      first_name: 'EndpointTest',
      last_name: 'User',
      password: 'password123',
    });
    token = response.body.token;
    userId = response.body.user.id;
  });

  it('should create a new user and return a token', async () => {
    const response = await request
      .post('/users')
      .send({
        first_name: 'NewTest',
        last_name: 'User',
        password: 'password123',
      })
      .expect(200);

    expect(response.body.user).toBeDefined();
    expect(response.body.token).toBeDefined();
  });

  it('should authenticate a user and return a token', async () => {
    const response = await request
      .post('/users/authenticate')
      .send({
        first_name: 'EndpointTest',
        password: 'password123',
      })
      .expect(200);

    expect(response.body.user).toBeDefined();
    expect(response.body.token).toBeDefined();
  });

  it('should fail authentication with wrong password', async () => {
    const response = await request
      .post('/users/authenticate')
      .send({
        first_name: 'EndpointTest',
        password: 'wrongpassword',
      })
      .expect(401);

    expect(response.body.error).toBeDefined();
  });

  it('should get all users with valid token', async () => {
    const response = await request
      .get('/users')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should fail to get users without token', async () => {
    await request.get('/users').expect(401);
  });

  it('should get a specific user with valid token', async () => {
    const response = await request
      .get(`/users/${userId}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(response.body).toBeDefined();
    expect(response.body.id).toBe(userId);
  });
});
