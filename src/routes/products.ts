import { FastifyInstance } from 'fastify';
import { ProductService } from '../services/product.service';

export default async function productsRoutes(fastify: FastifyInstance): Promise<void> {
  const svc = new ProductService();

  fastify.get('/products', async () => {
    const list = await svc.list();
    return { data: list };
  });

  fastify.get('/products/:id', async (request, reply) => {
    const id = (request.params as { id: string }).id;
    const prod = await svc.getById(id);
    if (!prod) return reply.code(404).send({ error: 'Not found' });
    return { data: prod };
  });
}
