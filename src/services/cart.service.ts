import prisma from '../db/prisma';
import { type CartItem } from '../types/index';

export class CartService {
  async getOrCreateCart(
    sessionId: string
  ): Promise<{ id: string; sessionId: string; createdAt: Date; updatedAt: Date }> {
    const existing = await prisma.cart.findUnique({
      where: { sessionId },
      include: { items: true },
    });
    if (existing) return existing;
    return prisma.cart.create({ data: { sessionId } });
  }

  async addItem(
    sessionId: string,
    productId: string,
    quantity = 1
  ): Promise<ReturnType<typeof prisma.cartItem.create>> {
    const cart = await this.getOrCreateCart(sessionId);
    const existing = await prisma.cartItem.findFirst({ where: { cartId: cart?.id, productId } });
    if (existing) {
      return prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + quantity },
      });
    }
    return prisma.cartItem.create({ data: { cartId: cart?.id, productId, quantity } });
  }

  async listItems(sessionId: string): Promise<CartItem[]> {
    const cart = await prisma.cart.findUnique({ where: { sessionId }, include: { items: true } });
    if (!cart) return [];
    return cart.items.map((i) => ({ id: i.id, productId: i.productId, quantity: i.quantity }));
  }

  async cleanCart(sessionId: string): Promise<void> {
    const cart = await prisma.cart.findUnique({ where: { sessionId } });
    if (!cart) return;
    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
  }
}
