import fastifyMongo from '@fastify/mongodb';
import mongoose from 'mongoose';

// MongoDB connection using Fastify plugin
export default async (fastify) => {
  // Fastify-MongoDB (for raw queries)
  fastify.register(fastifyMongo, {
    url: process.env.MONGODB_URI || 'mongodb://localhost:27017/healingwave',
    database: 'healingwave'
  });

  // Mongoose (for schemas)
  mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/healingwave');
  
  mongoose.connection.on('connected', () => {
    fastify.log.info('MongoDB connected via Mongoose');
  });
};