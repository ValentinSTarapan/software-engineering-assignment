/**
 * @file fallback_message.ts
 * @author Sorin Tarapan
 * ai: 20% (Assisted) - JSDoc comments drafted with Claude and reviewed by the author; no AI-written logic
 */

import { type MessageType } from 'group-4-shared';

/**
 * Builds the default reply Freddie sends when no proper response can be produced.
 *
 * Side Effects:
 * - None
 *
 * How to use:
 * return generateFallbackMessage();
 *
 * @returns An array containing a single Freddie fallback message.
 */
export function generateFallbackMessage(): Array<MessageType> {
    return [{
        id: Date.now(),
        text: 'Sorry, I don\'t know how to respond to that.',
        sender: 'freddie',
    }];
}