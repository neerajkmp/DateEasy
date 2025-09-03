import React, {createContext, useContext, useEffect, useState} from 'react';
import io, {Socket} from 'socket.io-client';
import {getCurUser} from '../util/getUser';
import { BACKEND_URI } from '../util/apiDetails';

type SocketContextType = {
  joinChat: (chatId: string) => void;
  sendMessage: (message: any) => void;
  deleteMessage: (payload: {}) => void;
  socket: () => void;
  isConnected: boolean;
};

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const SocketProvider = ({
  children,
  userId,
}: {
  children: React.ReactNode;
  userId: string;
}) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [userID, setUserId] = useState<string | null>(null);
  useEffect(() => {
    const fetchUser = async () => {
      const user = await getCurUser();
      if (user && user._id) {
        setUserId(user._id);
      }
    };
    console.log(userID);
    fetchUser();
  }, []);
  useEffect(() => {
    if (userId) {
      console.log('Connecting socket with userId:', userId);
      const newSocket = io(`${BACKEND_URI}/api/bunny/upload`, {
        query: {userId},
      });
      newSocket.on('connect', () => {
        console.log('Socket connected');
        setIsConnected(true);
      });
      newSocket.on('disconnect', () => {
        console.log('Socket disconnected');
        setIsConnected(false);
      });
      setSocket(newSocket);
      return () => {
        console.log('Cleaning up socket');
        newSocket.close();
        setIsConnected(false);
        setSocket(null);
      };
    }
  }, [userId]);

  const joinChat = (chatId: string) => {
    if (socket && isConnected) {
      socket.emit('joinChat', {chatId});
      console.log('Joined chat:', chatId);
    } else {
      console.log(socket);
      console.warn('Socket not connected, cannot join chat');
    }
  };
  const sendMessage = (message: any) => {
    if (socket && isConnected) {
      socket.emit('sendMessage', message);
      console.log('sended the message', message);
    } else {
      console.warn('Socket not connected, cannot send message');
    }
  };
  const deleteMessage = payload => {
    console.log(payload.msg_hash, payload.userId, payload.deleteForEveryone);
    if (socket && isConnected) {
      socket.emit('deleteMessage', payload);
      console.log('socket Deleted Message', payload);
    } else {
      console.warn('Socket not connected, cannot send message');
    }
  };

  return (
    <SocketContext.Provider
      value={{
        joinChat,
        sendMessage,
        deleteMessage,
        isConnected,
        socket,
        setSocket,
      }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};
