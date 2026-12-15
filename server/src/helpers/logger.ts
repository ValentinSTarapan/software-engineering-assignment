/**
 * @file logger.ts
 * @author Sorin Tarapan
 * ai 0%
 */

import { type MessageType } from 'group-4-shared';

/**
 * Logs a chat message's `id`, `sender`, and `text` to the console as a table.
 *
 * @param {MessageType} message - Chat message object to log.
 * @returns {void}
 *
 * Side Effects: Writes output to stdout via `console.table`.
 *
 * How to use:
 * logMessage(message);
 */
export function logMessage(message: MessageType): void {
	console.table({ id: message.id, sender: message.sender, text: message.text });
}
