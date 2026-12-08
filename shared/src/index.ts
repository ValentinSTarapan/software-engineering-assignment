/**
 * @file index.ts
 * @author Toby Gore + Sorin Tarapan
 * @AI: 10% - JSDocs on the Freddie database types drafted with Claude and reviewed by the authors; no AI-written logic
 */

/**
 * A message sent from the server on Freddie's behalf.
 * @interface ServerFreddieMessage
 * @property {number} id - Unique identifier for the message.
 * @property {string} text - The message content.
 * @property {'user' | 'freddie' | 'freddie-typing' | 'freddie-media-audio' | 'freddie-media-image' | 'freddie-media-link'} sender - Always the send of, user, freddie, or one his states or media elements.
 * @property {string} 'media-src' - The servers path, or external link to a file, only applicable when dealing with freddie's media messages.
 */
export interface MessageType {
	id: number;
	text: string;
	sender:
		| 'user'
		| 'freddie'
		| 'freddie-typing'
		| 'freddie-media-audio'
		| 'freddie-media-image'
		| 'freddie-media-link';
	'media-src'?: string;
}

/**
 * A message sent from the server on Freddie's behalf.
 * @interface ServerFreddieMessage
 * @property {number} id - Unique identifier for the message.
 * @property {string} text - The message content.
 * @property {'freddie'} sender - Always 'freddie'.
 */
export interface ServerFreddieMessage {
	id: number;
	text: string;
	sender: 'freddie';
}

export const MessageTypeSender = {
	User: 'user',
	Freddie: 'freddie',
	FreddieTyping: 'freddie-typing',
	FreddieMediaAudio: 'freddie-media-audio',
	FreddieMediaImage: 'freddie-media-image',
	FreddieMediaLink: 'freddie-media-link',
} as const;

export type MessageTypeSender = (typeof MessageTypeSender)[keyof typeof MessageTypeSender];

export const PORT = 5172;
export const replyWaitTime = 2500;

const isLocal =
	typeof window !== 'undefined' &&
	(window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

export const SERVER_URL = isLocal ? `http://localhost:${PORT}` : `https://server.freddie.t440s.duckdns.org`;

export class APIRoutes {
	static readonly SEND_MESSAGE = '/api/messages/send';
	static readonly HEALTH = '/api/health/check';
	static readonly ROOT = '/';
}

/**
 * A single answer Freddie can give, as stored in `freddieDataBase`.
 * @interface FreddieMessage
 * @property {string} id - Unique identifier for the answer, e.g. 'greeting_1'.
 * @property {string} text - The reply text shown to the user.
 * @property {string | null} mediaType - The kind of media attached to the answer, e.g. 'sound' or 'image', or null for none.
 * @property {string | null} media - Location of the attached media, or null for none.
 * @property {string | null} nextId - The `id` of the answer that follows this one, or null if nothing follows.
 * @property {number | null} weight - Relative weight when choosing between answers for the same topic, or null.
 */
export interface FreddieMessage {
	id: string;
	text: string;
	mediaType: string | null;
	media: string | null;
	nextId: string | null;
	weight: number | null;
}

/**
 * Shape of Freddie's conversation database: the trigger phrases for each
 * topic and the answers Freddie can give for it.
 * @interface FreddieMessageResponse
 * @property {{ greeting: string[], question: string[] }} topics - Maps each topic key to the phrases that select it.
 * @property {{ greeting: FreddieMessage[], question: FreddieMessage[] }} answer - Maps each topic key to the answers Freddie can give for it.
 */
export interface FreddieMessageResponse {
	topics: {
		greeting: string[]; // "hello"
		question: string[]; //"how is your family"
	};

	answer: {
		greeting: FreddieMessage[]; // "Freddie: hello darling, how are you?"
		question: FreddieMessage[]; // "Freddie: Answers the question"
	};
}

/**
 * A single answer Freddie can give for a topic.
 *
 * @property text - The reply text shown to the user.
 * @property mediaType - The kind of media attached to the reply, or 'none'.
 * @property media - Location of the attached media; unused when mediaType is 'none'.
 */
export interface AnswerType {
	readonly text: string;
	readonly mediaType: 'sound' | 'image' | 'none';
	readonly media: string;
}

/**
 * Shape of the responses file (server/data/responses.json).
 *
 * @property topics - Maps each topic key to the trigger phrases that select it.
 * @property answer - Maps each topic key to the answer Freddie gives for it.
 */
export interface ResponseTreeType {
	readonly topics: Readonly<Record<string, ReadonlyArray<string>>>;
	readonly answer: Readonly<Record<string, AnswerType>>;
}

/**
 * Freddie's conversation database, holding the trigger phrases and answers
 * for every topic. Replaces the old server/data/responses.json file.
 *
 * How to use:
 * const greetingAnswers = freddieDataBase.answer.greeting;
 *
 * @constant {FreddieMessageResponse} freddieDataBase
 * @export
 */
export const freddieDataBase: FreddieMessageResponse = {
	topics: {
		greeting: ['hello', 'hi', 'hey'],
		question: ['how is your family', 'how are you'],
	},
	answer: {
		greeting: [
			{
				id: 'greeting_1',
				text: 'Hello there...',
				mediaType: 'sound',
				media: 'Pretend this is a link/path to something that makes a sound',
				nextId: 'question_1',
				weight: 1,
			},
		],
		question: [
			{
				id: 'question_1',
				text: "I'm doing well, thank you for asking!",
				mediaType: 'image',
				media: null,
				nextId: null,
				weight: 1,
			},
		],
	},
};
