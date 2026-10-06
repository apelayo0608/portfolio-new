import compression from 'compression';
import cors from 'cors';
import express, { type ErrorRequestHandler } from 'express';
import helmet from 'helmet';
import { prisma } from './db.js';
import { contentRouter } from './routes/content.js';

const app = express();
const port = Number(process.env.API_PORT ?? 4000);

app.disable('x-powered-by');
app.use(helmet());
app.use(compression());
if (process.env.CORS_ORIGIN) app.use(cors({ origin: process.env.CORS_ORIGIN }));

app.get('/api/healthz', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: 'ok' });
  } catch {
    res.status(503).json({ status: 'db_unavailable' });
  }
});

app.use('/api', (_req, res, next) => {
  res.set('Cache-Control', 'public, max-age=60');
  next();
});
app.use('/api', contentRouter);
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

const onError: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
};
app.use(onError);

app.listen(port, () => console.log(`API listening on :${port}`));
