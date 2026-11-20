/**
 * @file index.ts
 * @author ...
 * AI: ...
 */

export interface MessageType {
    id: number;
    text: string;
    sender: 'user' | 'freddie';
}

export const MessageTypeSender = {
    User: 'user',
    Freddie: 'freddie',
} as const;

export type MessageTypeSender = typeof MessageTypeSender[keyof typeof MessageTypeSender];