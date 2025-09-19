import type { Response } from 'express';
import * as orderService from '../services/orderService.js';
import { AuthenticatedRequest } from '../middleware/authMiddleware.js';

export async function createOrder(req: AuthenticatedRequest, res: Response) {
  if (!req.user) {
    return res.status(401).json({ error: 'unathorized' });
  }

  try {
    const order = await orderService.createOrder(req.user.id, req.body.items);
    return res.status(201).json(order);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return res.status(400).json({ error: message });
  }
}

export async function getOrder(req: AuthenticatedRequest, res: Response) {
  if (!req.user) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  const id = Number(req.params.id);
  const order = await orderService.getOrderById(id);
  if (!order) return res.status(404).json({ error: 'not found' });
  if (order.userId !== req.user.id && !req.user.isAdmin)
    return res.status(403).json({ error: 'forbidden' });
  return res.json(order);
}

export async function listOrdersForUser(req: AuthenticatedRequest, res: Response) {
  if (!req.user) {
    return res.status(401).json({ error: 'unathorized' });
  }
  const orders = await orderService.listOrdersForUser(req.user.id);
  return res.json(orders);
}
