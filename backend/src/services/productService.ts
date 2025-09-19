import { prisma } from '../db/prismaClient.js';

export async function listAll() {
  return prisma.product.findMany();
}

export async function create(data: {
  name: string;
  description?: string;
  priceCents: number;
  stock?: number;
}) {
  if (!data.name || !data.priceCents === undefined) throw new Error('name and price required');
  return prisma.product.create({ data });
}

export async function getById(id: number) {
  return prisma.product.findUnique({ where: { id } });
}

export async function update(
  id: number,
  data: Partial<{ name: string; description: string; priceCents: number; stock: number }>,
) {
  return prisma.product.update({ where: { id }, data });
}

export async function remove(id: number) {
  await prisma.product.delete({ where: { id } });
}
