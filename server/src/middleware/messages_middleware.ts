/**
 * @file messages_middleware.ts
 * @author Sorin Tarapan + Ben Garratt
 * ai: 0%
 */

import { type Request, type Response, type NextFunction } from 'express';
import { type MessageType } from 'group-4-shared';
import { logMessage } from '../helpers/logger.ts';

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