/**
 * @file chat_types.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and JSDoc by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 *
 * Types sent between the client and server, and the format of a downloaded chat file.
 *
 * Requirements: R-ARC-3, R-ARC-4, R-CON-12, R-SAV-2
 */

/**
 * Represents a single chat message exchanged or stored in conversation history. Freddie's
 * messages carry `topicId` and `replyId` so chat history acts as conversation state, while
 * `options` holds optional button labels rendered under a message.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * const message: MessageType = {id: Date.now(), text: 'Middle', sender: 'user'};
 */
export interface MessageType {
	readonly id: number;
	readonly text: string;
	readonly sender: 'user' | 'freddie' | 'freddie-typing' | 'info';
	readonly topicId?: string;
	readonly replyId?: string;
	readonly options?: ReadonlyArray<string>;
}

/**
 * Payload posted by the client to the server. Because the server is stateless, the client derives
 * `lastTopicId`, `recentReplyIds`, and `seenTopicIds` from chat history on each turn.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * const request: ChatRequestInterface = {message, lastTopicId: 'wembley_1986', recentReplyIds: [...], seenTopicIds: [...]};
 */
export interface ChatRequestInterface {
	readonly message: MessageType;
	readonly lastTopicId: string | null;
	readonly recentReplyIds: ReadonlyArray<string>;
	readonly seenTopicIds: ReadonlyArray<string>;
}

/**
 * Payload returned by the server containing one or more response messages for sequential display.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * const response: ChatResponseInterface = {messages: [freddieMessage]};
 */
export interface ChatResponseInterface {
	readonly messages: ReadonlyArray<MessageType>;
}

/**
 * Versioned JSON structure for exporting and importing saved chat histories. The `version` field
 * allows upload validation to distinguish schema revisions.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * const file: ChatFileInterface = {version: 1, messages: chatHistory};
 */
export interface ChatFileInterface {
	readonly version: 1;
	readonly messages: ReadonlyArray<MessageType>;
}
