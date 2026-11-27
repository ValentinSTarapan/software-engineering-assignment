/**
 * @file messages_controller.ts
 * @author Sorin Tarapan
 * ai: 0%
 */


import { type Request, type Response } from 'express';
import { type MessageType } from 'group-4-shared';
import { logMessage } from '../helpers/logger.ts';
import { generateResponseMessage } from '../services/messages_services.ts';

export async function handleUserMessage(req: Request, res: Response): Promise<void> {
    const userMessage: MessageType = req.body;
    logMessage(userMessage);
    const responseMessages: Array<MessageType> = await generateResponseMessage([userMessage]);
    res.send(JSON.stringify(responseMessages));
    logMessage(responseMessages[0]);
}