/**
 * @file logger.ts
 * @author Sorin Tarapan
 * ai 0%
 */

import { type MessageType } from 'group-4-shared';

export function logMessage(message: MessageType): void {
    //console.log(`Message ID: ${message.id} | Sender: '${message.sender}' | Text: '${message.text}'`);
    console.table({id: message.id, sender: message.sender, text: message.text});
}