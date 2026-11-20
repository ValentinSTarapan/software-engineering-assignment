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

export enum MessageTypeSender {
    user = 'user',
    freddie = 'freddie'
}