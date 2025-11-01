import prisma from '../db/prisma';
import { type Product } from '../types/index';

export class ProductService {
  async list(): Promise<Product[]> {
    const products: {
      id: string;
      title: string;
      description: string | null;
      priceCents: number;
      stock: number;
      createdAt: Date;
      updatedAt: Date;
    }[] = await prisma.product.findMany({
      select: {
        id: true,
        title: true,
        description: true,
        priceCents: true,
        stock: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    return products.map(
      (p): Product => ({
        id: p.id,
        title: p.title,
        description: p.description,
        priceCents: p.priceCents,
        stock: p.stock,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      })
    );
  }

  async getById(id: string): Promise<Product | null> {
    const p = await prisma.product.findUnique({ where: { id } });
    if (!p) return null;
    return {
      id: p.id,
      title: p.title,
      description: p.description,
      priceCents: p.priceCents,
      stock: p.stock,
      createdAt: p.createdAt.toISOString(),
      updatedAt: p.updatedAt.toISOString(),
    };
  }
}
