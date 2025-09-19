import type { Request, Response } from 'express';
import * as authService from '../services/authService.js';

export async function register(req: Request, res: Response) {
  try {
    const { email, password, name } = req.body;
    const user = await authService.register({ email, password, name });
    const token = authService.generateToken(user);
    res.status(201).json({ user: { id: user.id, email: user.email, name: user.name }, token });
  } catch (err: unknown) {
    let message = 'Unknown error';
    if (err instanceof Error) {
      message = err.message;
    }
    res.status(400).json({ error: message });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    const user = await authService.authenticate(email, password);
    const token = authService.generateToken(user);
    res.json({ user: { id: user.id, email: user.email, name: user.name }, token });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    res.status(401).json({ error: message });
  }
}

interface AuthenticatedRequest extends Request {
  user: {
    id: number;
    email: string;
    name?: string;
    isAdmin?: boolean;
  };
}

export async function me(req: AuthenticatedRequest, res: Response) {
  const u = req.user;
  res.json({ id: u.id, email: u.email, name: u.name, isAdmin: u.isAdmin });
}
