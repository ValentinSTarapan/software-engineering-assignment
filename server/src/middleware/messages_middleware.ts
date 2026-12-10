/**
 * @file messages_middleware.ts
 * @author Sorin Tarapan + Ben Garratt
 * ai: 10% - JSDocs
 */

import { type Request, type Response, type NextFunction } from 'express';
import { type ChatRequestInterface, type MessageType } from 'group-4-shared';
import { logMessage } from '../helpers/logger.ts';

/**
 * Express middleware that validates and logs the incoming message body and passes control
 * to the next middleware or route handler.
 *
 * @param {Request} req - Express request whose `body` is a `ChatRequestInterface` or `MessageType`.
 * @param {Response} res - Express response object.
 * @param {NextFunction} next - Callback to invoke the next middleware in the chain.
 * @returns {void}
 */
export function logUserMessage(req: Request, res: Response, next: NextFunction): void {
	const body = req.body as (Partial<ChatRequestInterface> & Partial<MessageType>) | undefined;
	const userMessage: MessageType | undefined =
		body && typeof body === 'object' && 'message' in body && body.message
			? (body.message as MessageType)
			: (body as MessageType | undefined);

	if (!userMessage || typeof userMessage.text !== 'string') {
		res.status(400).json({ error: 'Message text must be a string.' });
		return;
	}

	if (userMessage.text.trim().length === 0) {
		res.status(400).json({ error: 'Message cannot be empty.' });
		return;
	}

	if (userMessage.text.length > 500) {
		res.status(400).json({ error: 'Message cannot exceed 500 characters.' });
		return;
	}

	logMessage(userMessage);
	next();
}
