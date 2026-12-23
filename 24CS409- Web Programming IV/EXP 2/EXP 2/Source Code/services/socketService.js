const { Server } = require('socket.io');

let io = null;

function initSocket(server, origin) {
  io = new Server(server, { cors: { origin } });
  return io;
}

// Rates are public, so every connected page receives the update.
function emitRateUpdate(payload) {
  if (io) io.emit('rate:updated', payload);
}

module.exports = { initSocket, emitRateUpdate };
