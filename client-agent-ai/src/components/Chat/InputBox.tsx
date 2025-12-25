/**
 * InputBox Component
 * Handles user message input with validation
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface InputBoxProps {
  onSendMessage: (message: string) => Promise<void>;
  isLoading: boolean;
  error: { message: string } | null;
}

export const InputBox: React.FC<InputBoxProps> = ({
  onSendMessage,
  isLoading,
  error,
}) => {
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSendMessage = async () => {
    if (message.trim() === '' || isLoading || isSending) return;

    setIsSending(true);
    try {
      await onSendMessage(message);
      setMessage('');
      inputRef.current?.focus();
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <motion.div
      className="border-t border-gray-200 bg-white/80 backdrop-blur-sm p-6 shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Error message display */}
      <AnimatePresence>
        {error && (
          <motion.div
            className="mb-4 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg flex items-start gap-3"
            initial={{ opacity: 0, y: -15, x: -20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-xl mt-0.5">⚠️</div>
            <div>
              <p className="font-semibold text-sm">Error</p>
              <p className="text-sm opacity-90">{error.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input area */}
      <div className="flex gap-3">
        <motion.input
          ref={inputRef}
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message..."
          disabled={isLoading || isSending}
          className="flex-1 px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 disabled:bg-gray-50 disabled:cursor-not-allowed transition-colors"
          whileFocus={{
            borderColor: '#3B82F6',
          }}
          transition={{ duration: 0.2 }}
        />
        <motion.button
          onClick={handleSendMessage}
          disabled={
            isLoading || isSending || message.trim() === ''
          }
          className={`px-8 py-3 rounded-xl font-semibold text-white transition-all ${
            isLoading || isSending || message.trim() === ''
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-lg'
          }`}
          whileHover={!isLoading && !isSending && message.trim() !== ''
            ? { 
                scale: 1.05,
                boxShadow: '0 12px 24px rgba(59, 130, 246, 0.4)',
              }
            : {}
          }
          whileTap={!isLoading && !isSending && message.trim() !== ''
            ? { scale: 0.95 }
            : {}
          }
          transition={{ duration: 0.2 }}
        >
          {isSending ? (
            <motion.span
              className="flex items-center gap-2"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <motion.div
                className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
              Sending...
            </motion.span>
          ) : (
            <motion.span className="flex items-center gap-2">
              📤 Send
            </motion.span>
          )}
        </motion.button>
      </div>

      {/* Helper text */}
      <motion.p
        className="text-xs text-gray-500 mt-3 ml-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.3 }}
      >
        💡 Press <kbd className="px-2 py-1 bg-gray-100 rounded border border-gray-300 text-gray-700">Enter</kbd> to send
      </motion.p>
    </motion.div>
  );
};
