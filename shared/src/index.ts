/**
 * @file index.ts
 * @author Toby Gore + Sorin Tarapan
 * @AI: 10% - JSDocs on the Freddie database types drafted with Claude and reviewed by the authors; no AI-written logic
 */

export * from './chat_types.js';
export * from './conversation_data_types.js';
export * from './error_record.js';
export * from './helpers/list_helpers.js';
export * from './helpers/topic_helpers.js';

/**
 * Supported sender identifiers for standard chat participants.
 */
export const MessageTypeSender = {
	User: 'user',
	Freddie: 'freddie',
} as const;

/**
 * Union of sender values defined in `MessageTypeSender`.
 */
export type MessageTypeSender = (typeof MessageTypeSender)[keyof typeof MessageTypeSender];

/**
 * Default port used for the local development server.
 */
export const PORT = 5172;
export const replyWaitTime = 3000;

/**
 * True when running in a browser context on localhost or 127.0.0.1.
 */
const isLocal =
	typeof window !== 'undefined' &&
	(window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

/**
 * Base URL for API requests, pointing to local `PORT` in local browser runs and the deployed
 * DuckDNS server URL otherwise.
 */
export const SERVER_URL = isLocal ? `http://localhost:${PORT}` : `https://server.freddie.t440s.duckdns.org`;

/**
 * API route path constants shared across client and server.
 */
export class APIRoutes {
	static readonly SEND_MESSAGE = '/api/messages/send';
	static readonly HEALTH = '/api/health/check';
	static readonly ROOT = '/';
}
