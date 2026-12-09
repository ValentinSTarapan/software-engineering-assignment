/**
 * @file messages_middleware.ts
 * @author Sorin Tarapan
 * ai: 0%
 */

import { type Request, type Response, type NextFunction } from 'express';
import { type MessageType } from 'group-4-shared';
import { logMessage } from '../helpers/logger.ts';

/**
 * Express middleware that logs the incoming `MessageType` request body and passes control
 * to the next middleware or route handler.
 *
 * @param {Request} req - Express request whose `body` is expected to be a `MessageType`.
 * @param {Response} res - Express response object.
 * @param {NextFunction} next - Callback to invoke the next middleware in the chain.
 * @returns {void}
 *
 * Side Effects: Writes message details to stdout via `logMessage`.
 *
 * How to use:
 * router.post('/send', logUserMessage, handleUserMessage);
 */
export function logUserMessage(req: Request, res: Response, next: NextFunction): void {
	const userMessage: MessageType = req.body;
	logMessage(userMessage);
	next();
}
