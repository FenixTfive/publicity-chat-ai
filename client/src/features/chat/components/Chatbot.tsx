import React, { useState, useEffect, useRef } from 'react';
import { useChatSocket } from '../hooks/useChatSocket';
import './Chatbot.css';

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const [inputValue, setInputValue] = useState('');

  const welcomeMessage = 'Hello! I am your AdSpace Assistant. I can help you find physical billboards, verify dimensions, check pricing, and check current availability. How can I help you today?';
  
  const {
    messages,
    isOnline,
    isTyping,
    sendMessage,
    hasUnread,
    setHasUnread,
  } = useChatSocket(isOpen, welcomeMessage);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  // Listen for catalog events querying specific listings
  useEffect(() => {
    const handleQueryCard = (e: Event) => {
      const spaceId = (e as CustomEvent).detail;
      setIsOpen(true);
      setHasUnread(false);
      sendMessage(`Can you give me the details and check active promotions for space ID ${spaceId}?`);
    };

    window.addEventListener('open-chat-with-id', handleQueryCard);
    return () => {
      window.removeEventListener('open-chat-with-id', handleQueryCard);
    };
  }, [messages, isOnline]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setHasUnread(false);
    }
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;
    sendMessage(inputValue);
    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const quickReplies = [
    'Show available billboards',
    'Any digital screens?',
    'Miami pricing',
    'Times Square Billboard specs',
  ];

  return (
    <div className="chatbot-container">
      {/* Floating Action Button (FAB) */}
      <button 
        className={`chatbot-launcher ${isOpen ? 'active' : ''}`} 
        onClick={toggleChat}
        title="Open Advertising AI Assistant"
      >
        {isOpen ? (
          <svg fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/>
          </svg>
        ) : (
          <svg fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/>
          </svg>
        )}
        {hasUnread && <span className="unread-badge"></span>}
      </button>

      {/* Chatbox Window */}
      <div className={`chat-window ${isOpen ? 'open' : ''}`}>
        {/* Chat Header */}
        <div className="chat-header">
          <div className="chat-agent-info">
            <div className="chat-avatar">AI</div>
            <div className="chat-status">
              <span className="chat-status-name">AdSpace Assistant</span>
              <span className="chat-status-indicator">
                <span className={`status-dot ${!isOnline ? 'offline' : ''}`}></span>
                {isOnline ? 'Active' : 'Active (HTTP API)'}
              </span>
            </div>
          </div>
          <button className="chat-close-btn" onClick={toggleChat} title="Minimize chat">
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 13H5v-2h14v2z"/>
            </svg>
          </button>
        </div>

        {/* Message Thread */}
        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div key={index} className={`msg-row ${msg.sender === 'user' ? 'user' : 'bot'}`}>
              <div className="msg-bubble">
                <div>{msg.text}</div>
                <span className="msg-time">{msg.timestamp}</span>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="msg-row bot">
              <div className="msg-bubble">
                <div className="typing-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Reply Chips */}
        <div className="chat-quick-replies">
          {quickReplies.map((reply, index) => (
            <button 
              key={index} 
              className="reply-chip"
              onClick={() => sendMessage(reply)}
            >
              {reply}
            </button>
          ))}
        </div>

        {/* Chat Input form */}
        <div className="chat-input-area">
          <input
            type="text"
            className="chat-input"
            placeholder="Type a message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button 
            className="chat-send-btn" 
            onClick={handleSend}
            disabled={!inputValue.trim() || isTyping}
            title="Send Message"
          >
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
