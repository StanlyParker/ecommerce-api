import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../db/prismaClient.js';
import config from '../config/index.js';

export async function register({
  email,
  password,
  name,
}: {
  email: string;
  password: string;
  name?: string;
}) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new Error('email already registered');

  const hashed = await bcrypt.hash(password, config.bcryptSaltRounds);
  const user = await prisma.user.create({
    data: { email, password: hashed, name },
  });
  return user;
}

export async function authenticate(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error('invalid credentials');

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) throw new Error('invalid credentials');

  return user;
}

export function generateToken(user: { id: number; email: string; isAdmin?: boolean }) {
  const payload = { sub: user.id, email: user.email, isAdmin: user.isAdmin ?? false };
  return jwt.sign(payload, config.jwtSecret, { expiresIn: '7d' });
}

type TokenPayload = {
  sub: number;
  email: string;
  isAdmin?: boolean;
};

export function verifyToken(token: string): TokenPayload {
  const decoded: unknown = jwt.verify(token, config.jwtSecret);

  if (typeof decoded === 'object' && decoded !== null && 'sub' in decoded && 'email' in decoded) {
    const { sub, email, isAdmin } = decoded as Record<string, unknown>;

    if (
      typeof sub === 'number' &&
      typeof email === 'string' &&
      (typeof isAdmin === 'boolean' || typeof isAdmin === 'undefined')
    ) {
      return {
        sub,
        email,
        isAdmin,
      };
    }
  }

  throw new Error('Invalid token payload');
}
