import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './routes/authRoutes.js';
import postRoutes from './routes/postRoutes.js';
import { handleError, notFound } from './middleware/errorMiddleware.js';

const app = express();
app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: { directives: { imgSrc: ["'self'", 'data:', 'blob:', 'https://res.cloudinary.com'] } } }));
app.use(cors({ origin: (origin, callback) => {
  const allowed = (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map((value) => value.trim());
  if (!origin || allowed.includes(origin)) return callback(null, true);
  callback(Object.assign(new Error('Origin is not allowed by CORS.'), { status: 403 }));
} }));
app.use(express.json({ limit: '20kb' }));
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use(notFound);
app.use(handleError);

export default app;
