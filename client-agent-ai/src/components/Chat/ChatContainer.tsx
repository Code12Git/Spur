/**
 * ChatContainer Component
 * Main component that brings together the entire chat UI
 */

import React from 'react';
import { motion } from 'framer-motion';
import { useChat } from '../../hooks/useChat';
import { MessageList } from './MessageList';
import { InputBox } from './InputBox';

export const ChatContainer: React.FC = () => {
  const { messages, isLoading, error, isTyping, sendMessage } =
    useChat();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      className="flex flex-col h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Premium Header */}
      <motion.div
        className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white p-6 shadow-lg relative overflow-hidden"
        variants={headerVariants}
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-blue-400/10 rounded-full blur-3xl -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-400/10 rounded-full blur-3xl -ml-16 -mb-16" />

        {/* Content */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="flex items-center gap-3 mb-2"
          >
            <div className="w-3 h-3 bg-blue-300 rounded-full animate-pulse" />
            <h1 className="text-3xl font-bold tracking-tight">Support Assistant</h1>
          </motion.div>

          <motion.p
            className="text-blue-100 text-sm font-medium ml-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45, duration: 0.4 }}
          >
            Powered by AI • Available 24/7
          </motion.p>
        </div>
      </motion.div>

      {/* Messages Area */}
      <MessageList messages={messages} isTyping={isTyping} />

      {/* Input Area */}
      <InputBox
        onSendMessage={sendMessage}
        isLoading={isLoading}
        error={error}
      />
    </motion.div>
  );
};
