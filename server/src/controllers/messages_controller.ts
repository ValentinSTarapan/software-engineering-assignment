/**
 * @file messages_controller.ts
 * @author Sorin Tarapan
 * ai: 0%
 */

import { type Request, type Response } from 'express';
import { type ChatRequestInterface, type MessageType } from 'group-4-shared';
import { logMessage } from '../helpers/logger.ts';
import { generateResponseMessage } from '../services/messages_services.ts';

/**
 * Express route handler that takes a `MessageType` from `req.body`, generates Freddie's reply
 * messages via `generateResponseMessage`, sends the JSON-serialized response array, and logs the
 * first generated reply message.
 *
 * @param {Request} req - Express request containing the incoming `MessageType` in `req.body`.
 * @param {Response} res - Express response used to send the serialized reply array.
 * @returns {Promise<void>} Resolves once the response has been sent and logged.
 *
 * Side Effects: Sends an HTTP response over `res` and logs the first reply message via `logMessage`
 * (plus any side effects from `generateResponseMessage`).
 *
 * How to use:
 * router.post('/send', logUserMessage, handleUserMessage);
 */
export async function handleUserMessage(req: Request, res: Response): Promise<void> {
	const body = req.body as Partial<ChatRequestInterface> & Partial<MessageType>;
	const chatRequest: ChatRequestInterface =
		body && typeof body === 'object' && 'message' in body && body.message
			? {
					message: body.message as MessageType,
					lastTopicId: body.lastTopicId ?? null,
					recentReplyIds: Array.isArray(body.recentReplyIds) ? body.recentReplyIds : [],
					seenTopicIds: Array.isArray(body.seenTopicIds) ? body.seenTopicIds : [],
				}
			: {
					message: body as MessageType,
					lastTopicId: null,
					recentReplyIds: [],
					seenTopicIds: [],
				};

	const responseMessages: Array<MessageType> = await generateResponseMessage(chatRequest);
	res.send(JSON.stringify(responseMessages));
	if (responseMessages[0]) {
		logMessage(responseMessages[0]);
	}
}
