/**
 * useChat Hook
 * Manages all chat-related state and operations
 */

import { useState, useCallback, useEffect } from 'react';
import type { Message, ApiError } from '../types';
import { apiService } from '../services/api';
import { generateSessionId, generateMessageId } from '../utils/formatters';
import { validateMessage } from '../utils/validators';

interface UseChatReturn {
  messages: Message[];
  sessionId: string;
  isLoading: boolean;
  error: ApiError | null;
  isTyping: boolean;
  sendMessage: (text: string) => Promise<void>;
  clearError: () => void;
}

export const useChat = (): UseChatReturn => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [sessionId, setSessionId] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  // Initialize session on mount
  useEffect(() => {
    const initSession = async () => {
      // Check if we have a stored session ID
      const storedSessionId = sessionStorage.getItem('chatSessionId');

      if (storedSessionId) {
        setSessionId(storedSessionId);
        // TODO: Fetch conversation history if needed
      } else {
        // Create new session
        const newSessionId = generateSessionId();
        setSessionId(newSessionId);
        sessionStorage.setItem('chatSessionId', newSessionId);
      }
    };

    initSession();
  }, []);

  const sendMessage = useCallback(
    async (text: string) => {
      // Validate input
      const validation = validateMessage(text);
      if (!validation.valid) {
        setError({
          message: validation.error || 'Invalid message',
          code: 'VALIDATION_ERROR',
        });
        return;
      }

      // Clear previous error
      setError(null);

      // Add user message to UI
      const userMessage: Message = {
        id: generateMessageId(),
        conversationId: sessionId,
        sender: 'user',
        text: text.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);
      setIsTyping(true);

      try {
        // Send to backend
        const response = await apiService.sendMessage({
          message: userMessage.text,
          sessionId: sessionId,
        });

        // Add AI response to messages
        const aiMessage: Message = {
          id: generateMessageId(),
          conversationId: response.sessionId,
          sender: 'ai',
          text: response.reply,
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, aiMessage]);

        // Update session ID if it changed
        if (response.sessionId !== sessionId) {
          setSessionId(response.sessionId);
          sessionStorage.setItem('chatSessionId', response.sessionId);
        }
      } catch (err: any) {
        const apiError: ApiError = {
          message:
            err.message ||
            'Failed to get a response from the AI. Please try again.',
          code: err.code || 'UNKNOWN_ERROR',
          status: err.status,
        };

        setError(apiError);

        // Add error message to chat
        const errorMessage: Message = {
          id: generateMessageId(),
          conversationId: sessionId,
          sender: 'ai',
          text: `I encountered an error: ${apiError.message}`,
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
        setIsTyping(false);
      }
    },
    [sessionId]
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    messages,
    sessionId,
    isLoading,
    error,
    isTyping,
    sendMessage,
    clearError,
  };
};
