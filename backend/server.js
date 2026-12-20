import 'dotenv/config';
import app from './app.js';
import { connectDatabase } from './config/db.js';

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new Error('JWT_SECRET must be set to at least 32 characters.');
const port = Number(process.env.PORT) || 5000;
connectDatabase().then(() => app.listen(port, () => console.info(`API listening on port ${port}`))).catch((error) => {
  console.error('Database connection failed:', error.message);
  process.exit(1);
});
