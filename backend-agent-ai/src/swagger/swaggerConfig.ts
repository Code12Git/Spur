import express from 'express';
import { chatController } from '../controllers';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Chat
 *   description: AI live chat endpoints for customer support agent
 */

/**
 * @swagger
 * /chat/message:
 *   post:
 *     summary: Send a message to the AI support agent
 *     description: |
 *       Sends a user message to the AI customer support agent for an e-commerce store.
 *       The agent responds based on conversation history and seeded knowledge (e.g., shipping policy, returns, support hours).
 *       Conversations are persisted in the database for context across sessions.
 *       If no sessionId is provided, a new conversation is started and a sessionId is returned.
 *     
 *       **Seeded Knowledge Example:**
 *       - Shipping: Free shipping on orders over $50, 3-5 business days to USA.
 *       - Returns: 30-day return policy, full refund if unused.
 *       - Support Hours: 9 AM - 5 PM EST, Monday to Friday.
 *     
 *       The AI uses an LLM (e.g., OpenAI/Claude) with a system prompt like: "You are a helpful support agent for a small e-commerce store. Answer clearly and concisely."
 *     
 *       Handles errors gracefully, such as empty messages or LLM failures.
 *     tags: [Chat]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - message
 *             properties:
 *               message:
 *                 type: string
 *                 description: The user's message to the AI agent
 *                 example: "What’s your return policy?"
 *               sessionId:
 *                 type: string
 *                 description: Optional conversation/session ID for context (UUID format)
 *                 example: "123e4567-e89b-12d3-a456-426614174000"
 *     responses:
 *       200:
 *         description: AI response generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 reply:
 *                   type: string
 *                   description: The AI agent's reply
 *                   example: "Our return policy allows refunds within 30 days for unused items."
 *                 sessionId:
 *                   type: string
 *                   description: The conversation/session ID (new or existing)
 *                   example: "123e4567-e89b-12d3-a456-426614174000"
 *       409:
 *         description: Conflict - empty or invalid message
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Message text cannot be empty"
 *                 code:
 *                   type: number
 *                   example: 409
 *       500:
 *         description: Internal server error (e.g., LLM API failure)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Sorry, something went wrong. Please try again later."
 */
router.post('/chat/message', chatController.chat);

export default router;