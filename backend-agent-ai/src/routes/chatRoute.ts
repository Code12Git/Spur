import express from 'express';
import { chatController } from '../controllers';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Chat
 *   description: Chat message endpoints for AI conversations
 */

/**
 * @swagger
 * /api/chat/message:
 *   post:
 *     summary: Send a message to the AI chat
 *     description: Sends a user message in a conversation session and returns an AI reply.
 *     tags: [Chat]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - message
 *               - sessionId
 *             properties:
 *               message:
 *                 type: string
 *                 description: The text message from the user
 *                 example: "Hello, how are you today?"
 *               sessionId:
 *                 type: string
 *                 description: The conversation/session ID to keep context across messages
 *                 example: "conv_123e4567-e89b-12d3-a456-426614174000"
 *     responses:
 *       200:
 *         description: Message processed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 reply:
 *                   type: string
 *                   example: "Message sent successfully"
 *       400:
 *         description: Bad request - missing or empty message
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
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 */
router.post('/message', chatController.chat);

export default router;