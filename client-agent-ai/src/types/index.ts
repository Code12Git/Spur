/**
 * Core types for the AI Chat Application
 */

export interface Message {
  id: string;
  conversationId: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

export interface Conversation {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  messageCount: number;
}

export interface ChatResponse {
  reply: string;
  sessionId: string;
}

export interface ChatRequest {
  message: string;
  sessionId?: string;
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

export interface ChatState {
  messages: Message[];
  sessionId: string | null;
  isLoading: boolean;
  error: ApiError | null;
  isTyping: boolean;
}
