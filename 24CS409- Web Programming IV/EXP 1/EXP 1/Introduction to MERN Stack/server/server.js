const http = require('http');
const app = require('./app');
const config = require('./config/env');
const { connectDB } = require('./config/db');
const { initSocket } = require('./services/socketService');

connectDB()
  .then(() => {
    const server = http.createServer(app);
    initSocket(server, config.clientUrl);
    server.listen(config.port, () => console.log(`GoldMate server on http://localhost:${config.port}`));
  })
  .catch((err) => {
    console.error('Failed to start:', err.message);
    process.exit(1);
  });
