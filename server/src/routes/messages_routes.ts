/** 
 * @file messages_routes.ts
 * @author Sorin Tarapan
 * AI: 100%
 */

import { Router } from 'express';
import { logUserMessage } from '../middleware/messages_middleware.ts';
import { handleUserMessage } from '../controllers/messages_controller.ts';
import { APIRoutes } from 'group-4-shared';

/**
 * Express router mounting message endpoints for the conversation engine.
 */
export const MESSAGES_ROUTER: Router = Router();

/**
 * Handles incoming chat requests at `APIRoutes.ROOT` by logging the user message
 * via `logUserMessage` and delegating response generation to `handleUserMessage`.
 */
MESSAGES_ROUTER.post(`${APIRoutes.ROOT}`, logUserMessage, handleUserMessage);
