import { CartService } from '../../services/cart.service';
import prisma from '../../db/prisma';

jest.mock('../../db/prisma', () => {
  return {
    cart: {
      findUnique: jest.fn().mockResolvedValue(null),
      create: jest.fn().mockResolvedValue({ id: 'c1', sessionId: 's1' }),
    },
    cartItem: {
      findFirst: jest.fn().mockResolvedValue(null),
      create: jest
        .fn()
        .mockResolvedValue({ id: 'ci1', cartId: 'c1', productId: 'p1', quantity: 1 }),
    },
  };
});

describe('CartService', () => {
  test('addItem creates cart and item if missing', async () => {
    const svc = new CartService();
    const item = await svc.addItem('s1', 'p1', 1);
    expect(item).toBeDefined();
    expect((prisma.cart.create as jest.Mock).mock.calls.length).toBeGreaterThanOrEqual(1);
  });
});
