/**
 * @file chat_types.ts
 * @author Dan Ball
 * AI: 1%  - file skeleton and outline comment by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */

/**
 * Outline (replace with real JSDoc once written):
 * MessageType, ChatRequestInterface, ChatResponseInterface and ChatFileInterface (plan section 05). Re- from index.ts.
 *
 * Requirements: R-ARC-3, R-ARC-4, R-CON-12, R-SAV-2
 * Plan: https://claude.ai/artifact/97eSTghc7cGGuaBVichvhX
 */
 export interface MessageType {
    readonly id: number;
    readonly text: string;
    readonly sender: 'user' | 'freddie' | 'freddie-typing' | 'info';
    readonly topicId?: string;
    readonly replyId?: string;
    readonly options?: ReadonlyArray<string>;
}
 export interface ChatRequestInterface{
    readonly message: MessageType;
    readonly lastTopicId: string | null;
    readonly recentReplyIds: ReadonlyArray<string>;
    readonly seenTopicIds: ReadonlyArray<string>;
}
 export interface ChatResponseInterface{
    readonly messages: ReadonlyArray<MessageType>;
}
export interface ChatFileInterface {
     readonly version: 1;
     readonly messages: ReadonlyArray<MessageType>;
}