import { Server } from 'socket.io';

export default function setupSocket(io: Server) {
  const users = new Map();
  const userSockets = new Map();

  io.on('connection', (socket) => {
    const userId = socket.handshake.query.userId as string;
    
    if (userId) {
      users.set(userId, socket.id);
      userSockets.set(socket.id, userId);
      io.emit('users_online', Array.from(users.keys()));
    }

    socket.on('join_chat', ({ chatId }) => {
      socket.join(chatId);
    });

    socket.on('send_message', (messageData) => {
      const { chatId } = messageData;
      socket.to(chatId).emit('receive_message', messageData);
    });

    socket.on('disconnect', () => {
      const userId = userSockets.get(socket.id);
      users.delete(userId);
      userSockets.delete(socket.id);
      io.emit('users_online', Array.from(users.keys()));
    });
  });
} 