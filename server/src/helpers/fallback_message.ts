/**
 * @file fallback_message.ts
 * @author Sorin Tarapan
 * ai 0%
 */

import { type MessageType } from 'group-4-shared';

export function generateFallbackMessage(): Array<MessageType> {
    return [{
        id: Date.now(),
        text: 'Sorry, I don\'t know how to respond to that.',
        sender: 'freddie',
    }];
}