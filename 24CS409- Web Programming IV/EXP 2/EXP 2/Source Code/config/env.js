require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is required (see .env.example).');

module.exports = {
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/goldmate',
  jwtSecret: process.env.JWT_SECRET,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  isProduction: process.env.NODE_ENV === 'production',
};
