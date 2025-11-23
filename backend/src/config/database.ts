import mongoose from 'mongoose';
import { logger } from '../utils/logger';
import dotenv from 'dotenv';
import path from 'path';

// .env file ko zabardasti load karein
dotenv.config({ path: path.resolve(__dirname, '..', '..', '.env') });

// Ab environment variable ko padhein
const MONGO_URI = process.env.MONGODB_URI;

// Check karein ki URI mili ya nahi
if (!MONGO_URI) {
  logger.error('FATAL ERROR: MONGODB_URI .env file mein nahi mili.');
  process.exit(1); // Server band kar dein agar URI nahi hai
}

const connectToDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    logger.info('MongoDB connected successfully');

    mongoose.connection.on('error', (err) => {
      logger.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      logger.warn('MongoDB disconnected');
    });

  } catch (error: any) {
    logger.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  }
};

export default connectToDB;