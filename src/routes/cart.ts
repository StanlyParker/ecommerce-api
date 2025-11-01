import { FastifyInstance } from 'fastify';
import { CartService } from '../services/cart.service';
import { z } from 'zod';

export default async function cartRoutes(fastify: FastifyInstance): Promise<void> {
  const svc = new CartService();

  fastify.post('/cart/add', async (request, reply) => {
    const body = z
      .object({
        sessionId: z.string(),
        productId: z.string(),
        quantity: z.number().int().positive().optional(),
      })
      .parse(request.body);
    await svc.addItem(body.sessionId, body.productId, body.quantity ?? 1);
    return reply.code(204).send();
  });

  fastify.get('/cart/:sessionId', async (request) => {
    const sessionId = (request.params as { sessionId: string }).sessionId;
    await svc.cleanCart(sessionId);
    return { ok: true };
  });
}
