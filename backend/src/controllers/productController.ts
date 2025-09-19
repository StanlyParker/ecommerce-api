import type { Request, Response } from 'express';
import * as productService from '../services/productService.js';

interface AuthenticatedRequest extends Request {
  user?: { id: number; email: string; isAdmin: boolean };
}

export async function listProducts(_req: Request, res: Response) {
  const products = await productService.listAll();
  return res.json(products);
}

export async function createProduct(req: AuthenticatedRequest, res: Response) {
  if (!req.user?.isAdmin) return res.status(403).json({ error: 'admin required' });

  try {
    const created = await productService.create(req.body);
    return res.status(201).json(created);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return res.status(400).json({ error: message });
  }
}

export async function updateProduct(req: AuthenticatedRequest, res: Response) {
  if (!req.user?.isAdmin) return res.status(403).json({ error: 'admin required ' });

  try {
    const id = Number(req.params.id);
    const updated = await productService.update(id, req.body);
    return res.json(updated);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return res.status(400).json({ error: message });
  }
}

export async function getProduct(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid product ID' });
  const product = await productService.getById(id);
  if (!product) return res.status(404).json({ error: 'not found ' });
  return res.json(product);
}

export async function deleteProduct(req: AuthenticatedRequest, res: Response) {
  if (!req.user?.isAdmin) return res.status(403).json({ error: 'admin required ' });

  const id = Number(req.params.id);
  await productService.remove(id);
  return res.status(204).send();
}
