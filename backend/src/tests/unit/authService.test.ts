import { describe, it, expect, beforeAll } from 'vitest';
import { prisma } from '../../db/prismaClient.js';
import * as authService from '../../services/authService.js';

describe('authService', () => {
  beforeAll(async () => {
    await prisma.user.deleteMany();
  });

  it('register and authenticate', async () => {
    const user = await authService.register({
      email: 't@ex.com',
      password: 'secret',
      name: 'Test',
    });
    expect(user.email).toBe('t@ex.com');
    const authed = await authService.authenticate('t@ex.com', 'secret');
    expect(authed.email).toBe('t@ex.com');
    const token = authService.generateToken(authed);
    expect(token).toBeTypeOf('string');
  });
});
