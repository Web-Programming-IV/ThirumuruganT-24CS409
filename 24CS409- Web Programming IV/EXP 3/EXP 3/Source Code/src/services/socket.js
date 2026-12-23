import { io } from 'socket.io-client';

// Calls onUpdate whenever an admin changes a rate. Returns a cleanup function.
export function subscribeToRates(onUpdate) {
  const socket = io();
  socket.on('rate:updated', onUpdate);
  return () => socket.disconnect();
}
