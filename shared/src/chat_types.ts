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
 * One message in the chat. Freddie's messages carry the topicId and replyId that produced them, so
 * the chat history holds the conversation state. options are button labels shown under the message.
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
 * What the client posts to the server. The server keeps no state, so the client works out
 * lastTopicId, recentReplyIds and seenTopicIds from the chat history and sends them each time.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * const request: ChatRequestInterface = {message, lastTopicId: 'wembley_1986', recentReplyIds: [...], seenTopicIds: [...]};
 */
 export interface ChatRequestInterface{
    readonly message: MessageType;
    readonly lastTopicId: string | null;
    readonly recentReplyIds: ReadonlyArray<string>;
    readonly seenTopicIds: ReadonlyArray<string>;
}

/**
 * What the server sends back: one or more messages, shown by the client one after another.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * const response: ChatResponseInterface = {messages: [freddieMessage]};
 */
 export interface ChatResponseInterface{
    readonly messages: ReadonlyArray<MessageType>;
}

/**
 * The format of a downloaded chat. The version number lets later formats be told apart on upload.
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