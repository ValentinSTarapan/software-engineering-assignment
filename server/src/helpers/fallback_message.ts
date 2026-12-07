/**
 * @file fallback_message.ts
 * @author Sorin Tarapan
 * @AI: 20% - JSDocs drafted with Claude and reviewed by the author; no AI-written logic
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
 * @author Sorin Tarapan
 * @returns {Array<MessageType>} An array containing a single Freddie fallback message.
 * @export
 */
export function generateFallbackMessage(): Array<MessageType> {
    return [{
        id: Date.now(),
        text: 'Sorry, I don\'t know how to respond to that.',
        sender: 'freddie',
    }];
}