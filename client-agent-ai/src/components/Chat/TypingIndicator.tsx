/**
 * TypingIndicator Component
 * Shows a typing animation when the AI is generating a response
 */

import React from 'react';
import { motion } from 'framer-motion';

interface TypingIndicatorProps {
  isVisible: boolean;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({ isVisible }) => {
  if (!isVisible) return null;

  const containerVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
      },
    },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
  };

  return (
    <motion.div
      className="flex items-center space-x-4 p-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
        <span className="text-lg">🤖</span>
      </div>
      <div className="flex space-x-2 items-center">
        <span className="text-sm text-gray-600 font-medium">Agent is typing</span>
        <div className="flex space-x-1 ml-2">
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              className="h-2.5 w-2.5 bg-blue-500 rounded-full"
              animate={{
                y: [0, -8, 0],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: index * 0.15,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};
