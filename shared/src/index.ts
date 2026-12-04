/**
 * @file index.ts
 * @author Toby Gore + Sorin Tarapan
 * AI: 0%
 */

export interface MessageType {
	id: number;
	text: string;
	sender: 'user' | 'freddie' | 'freddie-typing';
}

export interface ServerFreddieMessage {
	id: number;
	text: string;
	sender: 'freddie';
}

export const MessageTypeSender = {
	User: 'user',
	Freddie: 'freddie',
} as const;

export type MessageTypeSender = (typeof MessageTypeSender)[keyof typeof MessageTypeSender];

export const PORT = 5172;
export const replyWaitTime = 3000;

const isLocal =
	typeof window !== 'undefined' &&
	(window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

export const SERVER_URL = isLocal ? `http://localhost:${PORT}` : `https://server.freddie.t440s.duckdns.org`;

export class APIRoutes {
	static readonly SEND_MESSAGE = '/api/messages/send';
	static readonly ROOT = '/';
}

export interface FreddieMessage {
	"id": string,
	"text": string,
	"mediaType": string | null,
	"media": string | null,
	"nextId": string | null,
	"weight": number | null
}


export interface FreddieMessageResponse {
	"topics": {
		"greeting": string[], // "hello"
		"question": string[] //"how is your family" 
	},

	"answer": {
		"greeting": FreddieMessage[], // "Freddie: hello darling, how are you?"
		"question": FreddieMessage[] // "Freddie: Answers the question"
	}
}


// JSON DB HERE
