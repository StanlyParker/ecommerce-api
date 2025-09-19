import { describe, it, beforeAll, afterAll, expect } from 'vitest';
import { prisma } from '../../db/prismaClient.js';
import * as productService from '../../services/productService.js';

describe('productService', () => {
  beforeAll(async () => {
    await prisma.product.deleteMany();
  });

  afterAll(async () => {
    await prisma.product.deleteMany();
  });

  it('creates and lists products', async () => {
    const p = await productService.create({ name: 'Widget', priceCents: 1000, stock: 10 });
    expect(p.name).toBe('Widget');
    const list = await productService.listAll();
    expect(list.length).toBeGreaterThanOrEqual(1);
  });
});
