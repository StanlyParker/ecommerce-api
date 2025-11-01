import { FastifyInstance } from 'fastify';
import prisma from '../db/prisma';
import { CartService } from '../services/cart.service';
import { PaymentService } from '../services/payment.service';

export default async function checkoutRules(fastify: FastifyInstance): Promise<void> {
  const cartSvc = new CartService();
  const paymentSvc = new PaymentService();

  fastify.post('/checkout', async (request, reply) => {
    const body = request.body as { sessionId: string };
    if (!body || !body.sessionId) return reply.code(400).send({ error: 'sessionId is required' });

    const items = await cartSvc.listItems(body.sessionId);
    if (items.length === 0) return reply.code(400).send({ error: 'Cart is empty' });

    const productIds = items.map((i) => i.productId);
    const products = await prisma.product.findMany({ where: { id: { in: productIds } } });

    let total = 0;
    for (const it of items) {
      const p = products.find((x) => x.id === it.productId);
      if (!p) return reply.code(400).send({ error: 'Product not found' });
      total += p.priceCents * it.quantity;
    }

    const payment = await paymentSvc.createPaymentIntent(total);

    const order = await prisma.order.create({
      data: { totalCents: total, paymentId: payment.id, status: 'pending' },
    });

    await cartSvc.cleanCart(body.sessionId);

    return { orderId: order.id, clientSecret: payment.clientSecret };
  });

  return;
}
