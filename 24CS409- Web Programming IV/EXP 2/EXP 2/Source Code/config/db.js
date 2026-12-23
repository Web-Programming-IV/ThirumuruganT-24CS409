const mongoose = require('mongoose');
const config = require('./env');

async function connectDB() {
  const conn = await mongoose.connect(config.mongoUri);
  console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
}

module.exports = { connectDB };
