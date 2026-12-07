/**
 * @file messages_middleware.ts
 * @author Sorin Tarapan
 * ai: 0%
 */

import { type Request, type Response, type NextFunction } from 'express';
import { type MessageType } from 'group-4-shared';
import { logMessage } from '../helpers/logger.ts';

export function logUserMessage(req: Request, res: Response, next: NextFunction): void {
    const userMessage: MessageType = req.body;
    logMessage(userMessage);
    next();
}