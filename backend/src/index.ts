import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import app from './app.js';
import logger from './utils/logger.js';

const PORT = Number(process.env.PORT || 4010);

const prisma = new PrismaClient();

async function main() {
  await prisma.$connect();
  app.locals.prisma = prisma;

  app.listen(PORT, () => {
    logger.info(`E-commerce API backend listening on : ${PORT}`);
  });
}

if (process.env.NODE_ENV !== 'test') {
  main().catch((err) => {
    logger.info(err);
    process.exit(1);
  });
}

export default app;
