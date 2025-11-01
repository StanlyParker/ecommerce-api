import { buildApp } from '../../app';
import prisma from '../../db/prisma';
import request from 'supertest';
import { FastifyInstance } from 'fastify';

jest.mock('../../services/payment.service', () => {
    return {
        PaymentService: jest.fn().mockImplementation(() => ({
            createPaymentIntent: jest.fn().mockResolvedValue({
                id: 'pi_test',
                clientSecret: 'secret_test' 
            }),
        })),
    };
});

describe('Checkout E2E', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp();
    await prisma.$connect();
    await prisma.product.create({
      data: { title: 'Test', priceCents: 1000, stock: 10, description: 'x' },
    });
  });

  afterAll(async () => {
    await prisma.cartItem.deleteMany();
    await prisma.cart.deleteMany();
    await prisma.product.deleteMany();
    await prisma.$disconnect();
    await app.close();
  });

  test('checkout returns orderId', async () => {
    await request(app.server)
      .post('/api/cart/add')
      .send({ sessionId: 's-e2e', productId: (await prisma.product.findFirst())?.id, quantity: 1 });
    const res = await request(app.server).post('/api/checkout').send({ sessionId: 's-e2e' });
    expect(res.status).toBe(200);
    expect(res.body.orderId).toBeDefined();
  }, 20000);
});
