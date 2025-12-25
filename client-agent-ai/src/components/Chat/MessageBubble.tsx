/**
 * MessageBubble Component
 * Displays individual chat messages with styling
 */

import React from 'react';
import { motion } from 'framer-motion';
import type { Message } from '../../types';
import { formatTimestamp } from '../../utils/formatters';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUserMessage = message.sender === 'user';

  const messageVariants = {
    hidden: isUserMessage
      ? { opacity: 0, x: 100, y: 20 }
      : { opacity: 0, x: -100, y: 20 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.4,
      },
    },
  };

  return (
    <motion.div
      className={`flex mb-4 ${isUserMessage ? 'justify-end' : 'justify-start'}`}
      variants={messageVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl shadow-md ${
          isUserMessage
            ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-br-none'
            : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
        }`}
        whileHover={{ 
          y: -2,
          boxShadow: isUserMessage 
            ? '0 8px 20px rgba(59, 130, 246, 0.3)' 
            : '0 8px 20px rgba(0, 0, 0, 0.1)'
        }}
        transition={{ duration: 0.2 }}
      >
        <p className="text-sm break-word whitespace-normal leading-relaxed font-medium">
          {message.text}
        </p>
        <motion.span
          className={`text-xs mt-2 block ${
            isUserMessage ? 'text-blue-100' : 'text-gray-500'
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {formatTimestamp(message.timestamp)}
        </motion.span>
      </motion.div>
    </motion.div>
  );
};
