import { UserStore } from '../models/user';
import { User } from '../types';

const store = new UserStore();

describe('User Model', () => {
  it('should have an index method', () => {
    expect(store.index).toBeDefined();
  });

  it('should have a show method', () => {
    expect(store.show).toBeDefined();
  });

  it('should have a create method', () => {
    expect(store.create).toBeDefined();
  });

  it('should have an authenticate method', () => {
    expect(store.authenticate).toBeDefined();
  });

  it('create method should add a user', async () => {
    const user: User = {
      first_name: 'John',
      last_name: 'Doe',
      password: 'password123',
    };

    const result = await store.create(user);

    expect(result.first_name).toBe('John');
    expect(result.last_name).toBe('Doe');
    expect(result.id).toBeDefined();
  });

  it('index method should return a list of users', async () => {
    const result = await store.index();
    expect(result.length).toBeGreaterThanOrEqual(1);
  });

  it('show method should return the correct user', async () => {
    const user: User = {
      first_name: 'Jane',
      last_name: 'Smith',
      password: 'password456',
    };

    const created = await store.create(user);
    const result = await store.show(created.id as number);

    expect(result.first_name).toBe('Jane');
    expect(result.last_name).toBe('Smith');
  });

  it('authenticate method should return user on correct credentials', async () => {
    const user: User = {
      first_name: 'AuthTest',
      last_name: 'User',
      password: 'testpass123',
    };

    await store.create(user);
    const result = await store.authenticate('AuthTest', 'testpass123');

    expect(result).not.toBeNull();
    expect(result?.first_name).toBe('AuthTest');
  });

  it('authenticate method should return null on incorrect password', async () => {
    const result = await store.authenticate('AuthTest', 'wrongpassword');
    expect(result).toBeNull();
  });
});
