/**
 * @file conversation_data_types.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and outline comment by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */

/**
 * Outline (replace with real JSDoc once written):
 * HandlingLevelType, ConversationDataInterface, TopicInterface, ReplyInterface, AnswerOptionInterface, MediaInterface (plan section 04). Re-export from index.ts.
 *
 * Requirements: R-ARC-4, R-ARC-5
 * Plan: https://claude.ai/artifact/97eSTghc7cGGuaBVichvhX
 */
export interface MediaInterface{readonly type: 'sound' | 'image'; readonly src: string}
export type HandlingLevelType = 'open' | 'careful' | 'redirect' | 'safety';
export interface ReplyInterface{
    readonly id: string;
    readonly parts: string[];
    readonly song?: string;
    readonly media?: MediaInterface;
}

export interface AnswerOptionInterface{
    readonly label: string;
    readonly keywords?: ReadonlyArray<string>;
    readonly next: string;
}
export interface TopicInterface {
    readonly level: HandlingLevelType;
    readonly prompt?: string;
    readonly keywords: ReadonlyArray<string>;
    readonly replies: ReadonlyArray<ReplyInterface>;
    readonly options?: ReadonlyArray<AnswerOptionInterface>;
    readonly followUps?: ReadonlyArray<string>;
    readonly infoNote?: string;
    readonly sources: ReadonlyArray<string>;
}
export interface ConversationDataInterface {
    readonly version: 1;
    readonly starters: ReadonlyArray<string>;
    readonly fallbacks: ReadonlyArray<ReplyInterface>;
    readonly topics: Readonly<Record<string, TopicInterface>>
}
export type MetaFileInterface = Omit<ConversationDataInterface, 'topics'>;
export type TopicFileInterface = Readonly<Record<string, TopicInterface>>;