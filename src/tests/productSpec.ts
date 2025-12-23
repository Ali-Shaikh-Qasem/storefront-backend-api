import { ProductStore } from '../models/product';
import { Product } from '../types';

const store = new ProductStore();

describe('Product Model', () => {
  it('should have an index method', () => {
    expect(store.index).toBeDefined();
  });

  it('should have a show method', () => {
    expect(store.show).toBeDefined();
  });

  it('should have a create method', () => {
    expect(store.create).toBeDefined();
  });

  it('should have a getByCategory method', () => {
    expect(store.getByCategory).toBeDefined();
  });

  it('should have a getPopular method', () => {
    expect(store.getPopular).toBeDefined();
  });

  it('create method should add a product', async () => {
    const product: Product = {
      name: 'Test Product',
      price: 100,
      category: 'Electronics',
    };

    const result = await store.create(product);

    expect(result.name).toBe('Test Product');
    expect(result.price).toBe(100);
    expect(result.category).toBe('Electronics');
    expect(result.id).toBeDefined();
  });

  it('index method should return a list of products', async () => {
    const result = await store.index();
    expect(result.length).toBeGreaterThanOrEqual(1);
  });

  it('show method should return the correct product', async () => {
    const product: Product = {
      name: 'Laptop',
      price: 1500,
      category: 'Computers',
    };

    const created = await store.create(product);
    const result = await store.show(created.id as number);

    expect(result.name).toBe('Laptop');
    expect(result.price).toBe(1500);
  });

  it('getByCategory method should return products in a category', async () => {
    const product1: Product = {
      name: 'Phone',
      price: 800,
      category: 'Mobile',
    };

    const product2: Product = {
      name: 'Tablet',
      price: 500,
      category: 'Mobile',
    };

    await store.create(product1);
    await store.create(product2);

    const result = await store.getByCategory('Mobile');
    expect(result.length).toBeGreaterThanOrEqual(2);
  });
});
