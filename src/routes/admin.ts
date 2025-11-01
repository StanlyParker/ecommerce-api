import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import prisma from '../db/prisma';

export default async function adminRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.post('/admin/products', async (request, reply) => {
    const schema = z.object({
      title: z.string().min(1),
      description: z.string().optional(),
      priceCents: z.number().int().nonnegative(),
      stock: z.number().int().nonnegative().optional(),
    });
    const body = schema.parse(request.body);
    const p = await prisma.product.create({
      data: {
        title: body.title,
        description: body.description,
        priceCents: body.priceCents,
        stock: body.stock ?? 0,
      },
    });
    return reply.code(201).send({ data: p });
  });
}
