const mongoose = require('mongoose');

/**
 * Connect to MongoDB. Exits the process on failure so the platform (Render)
 * restarts the service instead of running without a database.
 */
async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGO_URI is not set. Copy .env.example to .env and fill it in.');
  }
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 15000,
  });
  console.log('[db] connected to MongoDB');
  return mongoose.connection;
}

module.exports = { connectDB };
