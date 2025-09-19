import type { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../services/authService.js';
import prisma from '../db/prismaClient.js';

export interface RequestUser {
  id: number;
  email: string;
  isAdmin: boolean;
}

export interface AuthenticatedRequest extends Request {
  user?: RequestUser;
}

export async function authMiddleware(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: 'missing authorization' });
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'invalid authorization format' });
  }

  try {
    const payload = verifyToken(token);
    const user = await prisma.user.findUnique({ where: { id: Number(payload.sub) } });
    if (!user) return res.status(401).json({ error: 'invalid token user' });
    req.user = { id: user.id, email: user.email, isAdmin: user.isAdmin };
    return next();
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'invalid token';
    return res.status(401).json({ error: message });
  }
}
