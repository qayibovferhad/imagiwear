import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { env } from './config/env';
import { connectDB } from './config/db';
import { errorHandler } from './middleware/errorHandler';
import router from './routes';

const app = express();

app.use(cors());
app.use(express.json());

// Public health check.
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api', router);

// Centralised error handler — must be last middleware.
app.use(errorHandler);

async function bootstrap(): Promise<void> {
  await connectDB();
  app.listen(env.port, () => {
    console.log(`[api] Listening on http://localhost:${env.port}`);
  });
}

bootstrap().catch((err) => {
  console.error('[api] Fatal startup error:', err);
  process.exit(1);
});
