import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import logger from './utils/logger.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.use((err: Error & { status?: number }, _req: Request, res: Response) => {
  logger.info(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal error' });
});

export default app;
