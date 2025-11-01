import 'dotenv/config';
import { buildApp } from './app';
import prisma from './db/prisma';
import pino from 'pino';

const logger = pino({
  level: 'info',
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
      transateTime: 'SYS:standard',
      ignore: 'pid,hostname',
    },
  },
});

const PORT = Number(process.env.PORT ?? 4000);

async function start(): Promise<void> {
  const app = await buildApp();

  try {
    await prisma.$connect();
  } catch (err) {
    logger.error({ err }, 'Prisma failed to connect');
    process.exit(1);
  }

  await app.listen({ port: PORT, host: '0.0.0.0' });
  logger.info(`Server listening on ${PORT}`);
}

start().catch((err) => {
  logger.error(err);
  process.exit(1);
});
