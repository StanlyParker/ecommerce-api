import { prisma } from '../db/prismaClient.js';

export async function createOrder(
  userId: number,
  items: { productId: number; quantity: number }[],
) {
  if (!items || items.length === 0) {
    throw new Error('order must contain items');
  }

  return prisma.$transaction(async (tx) => {
    const products = await Promise.all(
      items.map((it) => tx.product.findUnique({ where: { id: it.productId } })),
    );

    let total = 0;
    products.forEach((p, idx) => {
      const it = items[idx];
      if (!p) throw new Error(`product ${it.productId} not found`);
      if (p.stock < it.quantity) {
        throw new Error(`insufficient stock for product ${p.id}`);
      }
      total += p.priceCents * it.quantity;
    });

    const order = await tx.order.create({
      data: {
        userId,
        totalCents: total,
      },
    });

    await Promise.all(
      items.map(async (it) => {
        const p = await tx.product.update({
          where: { id: it.productId },
          data: { stock: { decrement: it.quantity } },
        });

        await tx.orderItem.create({
          data: {
            orderId: order.id,
            productId: it.productId,
            quantity: it.quantity,
            unitPriceCents: p.priceCents,
          },
        });
      }),
    );
    return order;
  });
}

export async function getOrderById(id: number) {
  return prisma.order.findUnique({
    where: { id },
    include: { items: true },
  });
}

export async function listOrdersForUser(userId: number) {
  return prisma.order.findMany({
    where: { userId },
    include: { items: true },
    orderBy: { createdAt: 'desc' },
  });
}
