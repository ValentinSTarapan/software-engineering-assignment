/**
 * @file messages_middleware.ts
 * @author Sorin Tarapan + Ben Garratt
 * ai: 10% - JSDocs
 */

import { type Request, type Response, type NextFunction } from 'express';
import { type MessageType } from 'group-4-shared';
import { logMessage } from '../helpers/logger.ts';

/**
 * Validates and logs a user's message.
 * Checks that the message exists, that its text is a string,
 * that it is not empty and that it does not exceed 500 characters. *
 * @param {Request} req - The Express request containing the user's message.
 * @param {Response} res - The Express response used to return validation errors.
 * @param {NextFunction} next - The function that passes control to the next middleware.
 * @returns {void}
 */
export function logUserMessage(req: Request, res: Response, next: NextFunction): void {
    const userMessage: MessageType = req.body;

    if (!userMessage || typeof userMessage.text !== 'string') {
        res.status(400).json({ error: "Message text must be a string." });
        return;
    }

    if (userMessage.text.trim().length === 0) {
        res.status(400).json({ error: "Message cannot be empty." });
        return;
    }

    if (userMessage.text.length > 500) {
        res.status(400).json({ error: "Message cannot exceed 500 characters." });
        return;
    }

    logMessage(userMessage);
    next();
}