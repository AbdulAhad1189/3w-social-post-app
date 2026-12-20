import mongoose from 'mongoose';

export async function connectDatabase() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required');
  mongoose.set('autoCreate', false);
  await mongoose.connect(process.env.MONGODB_URI, { dbName: 'social_post_app' });
  console.info('Connected to MongoDB');
}
