/**
 * @file index.ts
 * @author ...
 * AI: ...
 */

export interface MessageType {
    id: number;
    text: string;
    sender: 'user' | 'freddie' | 'freddie-typing';
}

export const MessageTypeSender = {
    User: 'user',
    Freddie: 'freddie',
} as const;

export type MessageTypeSender = typeof MessageTypeSender[keyof typeof MessageTypeSender];

export const port = 3000;
