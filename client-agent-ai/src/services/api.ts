/**
 * API Service Layer
 * Handles all communication with the backend
 */

import type { ChatRequest, ChatResponse, ApiError } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  /**
   * Send a message to the AI agent
   */
  async sendMessage(request: ChatRequest): Promise<ChatResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/chat/message`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        const error = await this.handleErrorResponse(response);
        throw error;
      }

      const data: ChatResponse = await response.json();
      return data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Fetch conversation history for a session
   */
  async getConversationHistory(sessionId: string): Promise<any> {
    try {
      const response = await fetch(
        `${this.baseUrl}/conversations/${sessionId}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        const error = await this.handleErrorResponse(response);
        throw error;
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Create a new conversation session
   */
  async createSession(): Promise<{ sessionId: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/conversations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const error = await this.handleErrorResponse(response);
        throw error;
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Handle error responses from the API
   */
  private async handleErrorResponse(response: Response): Promise<never> {
    let errorMessage = 'An error occurred';
    let errorCode = response.status;

    try {
      const data = await response.json();
      errorMessage = data.message || errorMessage;
      errorCode = data.code || errorCode;
    } catch {
      // If JSON parsing fails, use default error message
    }

    const error: ApiError = {
      message: errorMessage,
      code: String(errorCode),
      status: response.status,
    };

    throw error;
  }

  /**
   * Handle caught exceptions
   */
  private handleError(error: any): never {
    if (error.message) {
      // Already our error format
      throw error;
    }

    // Network error or other exception
    const apiError: ApiError = {
      message:
        error instanceof Error
          ? error.message
          : 'Network error. Please check your connection.',
      code: 'NETWORK_ERROR',
    };

    throw apiError;
  }
}

export const apiService = new ApiService();
