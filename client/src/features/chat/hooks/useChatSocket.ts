import { useState, useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';

export const useChatSocket = (isOpen: boolean, initialWelcome: string) => {
  const [isOnline, setIsOnline] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'bot',
      text: initialWelcome,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const socketRef = useRef<Socket | null>(null);

  // Dynamically update welcome message timestamp when chat opens (only if chat is empty/untouched)
  useEffect(() => {
    if (isOpen) {
      setMessages((prev) => {
        if (prev.length === 1 && prev[0].sender === 'bot') {
          return [
            {
              sender: 'bot',
              text: initialWelcome,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ];
        }
        return prev;
      });
    }
  }, [isOpen, initialWelcome]);

  useEffect(() => {
    // Establish connection to backend
    const socket = io(BACKEND_URL, {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5,
      reconnectionDelay: 2000,
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Connected to WebSocket server:', socket.id);
      setIsOnline(true);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
      setIsOnline(false);
    });

    socket.on('connect_error', (error) => {
      console.warn('Socket connection error, falling back to HTTP API:', error.message);
      setIsOnline(false);
    });

    socket.on('messageToClient', (data: { response: string; timestamp: string }) => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: data.response,
          timestamp: new Date(data.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      
      if (!isOpen) {
        setHasUnread(true);
      }
    });

    socket.on('errorToClient', (data: { message: string }) => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: `⚠️ Error: ${data.message}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    });

    return () => {
      socket.disconnect();
    };
  }, [isOpen]);

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMessage: ChatMessage = {
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    const historyPayload = messages.map((m) => ({
      sender: m.sender,
      text: m.text,
    }));

    const payload = {
      message: textToSend,
      history: historyPayload,
    };

    if (isOnline && socketRef.current?.connected) {
      socketRef.current.emit('messageToServer', payload);
    } else {
      console.log('Socket offline. Emitting chatbot payload via HTTP API...');
      try {
        const response = await fetch(`${BACKEND_URL}/api/chat`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error('HTTP request failed.');
        }

        const result = await response.json();
        
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: result.response,
            timestamp: new Date(result.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      } catch (error) {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: '⚠️ Communication issue: Connection to server lost.',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        console.error('REST fallback failed', error);
      }
    }
  };

  return {
    messages,
    isOnline,
    isTyping,
    sendMessage,
    hasUnread,
    setHasUnread,
  };
};
