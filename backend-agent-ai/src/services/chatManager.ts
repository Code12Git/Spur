// services/chatManager.ts
import { Message } from "../../generated/prisma/browser";
import _ from "lodash";
import { ERROR_CODES } from "../utils/errors";
import { AppError } from "../utils/appError";

const sendChat = async (body: Partial<Message>): Promise<{ reply: string; sessionId: string }> => {
  const { message, sessionId } = body;

  if (!message || _.isEmpty(message.trim())) {
    throw new AppError(
      ERROR_CODES.INVALID_REQUEST_DATA.code,
      "Message text cannot be empty",
      ERROR_CODES.INVALID_REQUEST_DATA.statusCode
    );
  }


  const reply = "This is a mock AI response. LLM integration coming soon!";

  return {
    reply,
    sessionId: sessionId || "new-session-id-placeholder", 
  };
};

export { sendChat };