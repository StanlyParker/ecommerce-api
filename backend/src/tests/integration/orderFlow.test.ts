import request from 'supertest';
import { describe, it, beforeAll, afterAll, expect } from 'vitest';
import app from '../../app.js';
import { prisma } from '../../db/prismaClient.js';
import * as authService from '../../services/authService.js';

let authToken = '';

let productId = 0;

describe('order flow', () => {
  beforeAll(async () => {
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();

    await prisma.user
      .create({
        data: {
          email: 'buyer@example.com',
          password: await (async () => {
            const h = await authService.register({ email: 'x@y', password: 'x', name: 'a' });
            return h.password;
          })(),
          name: 'Buyer',
        },
      })
      .catch(() => null);

    await authService.register({
      email: 'buyer2@example.com',
      password: 'password',
      name: 'Buyer2',
    });

    const loginResp = await authService.authenticate('buyer2@example.com', 'password');
    authToken = authService.generateToken(loginResp);

    const prod = await prisma.product.create({
      data: { name: 'Gadget', priceCents: 2000, stock: 5 },
    });
    productId = prod.id;
  });

  afterAll(async () => {
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();
  });

  it('creates an order and reduces stock', async () => {
    const res = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ items: [{ productId, quantity: 2 }] })
      .expect(201);

    expect(res.body).toHaveProperty('id');
    const p = await prisma.product.findUnique({ where: { id: productId } });
    expect(p?.stock).toBe(3);
    console.log(res.body);
  });
});
