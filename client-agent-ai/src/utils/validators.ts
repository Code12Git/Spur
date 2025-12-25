/**
 * Input validation utilities
 */

const MAX_MESSAGE_LENGTH = 2000;
const MIN_MESSAGE_LENGTH = 1;

export const validateMessage = (message: string): { valid: boolean; error?: string } => {
  const trimmed = message.trim();

  if (trimmed.length < MIN_MESSAGE_LENGTH) {
    return { valid: false, error: 'Message cannot be empty' };
  }

  if (trimmed.length > MAX_MESSAGE_LENGTH) {
    return {
      valid: false,
      error: `Message is too long (max ${MAX_MESSAGE_LENGTH} characters)`,
    };
  }

  return { valid: true };
};

export const truncateMessage = (message: string, maxLength: number = 500): string => {
  if (message.length > maxLength) {
    return message.substring(0, maxLength) + '...';
  }
  return message;
};
