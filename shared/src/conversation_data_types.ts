/**
 * @file conversation_data_types.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and JSDoc by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 *
 * Types describing Freddie's conversation data: the topics he can talk about, his replies, and the
 * answer options he offers. The data itself lives on the server; only these shapes are shared.
 *
 * Requirements: R-ARC-4, R-ARC-5
 */

/**
 * An optional sound or image attached to a reply.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * const media: MediaInterface = {type: 'sound', src: '/audio/hello.mp3'};
 */
export interface MediaInterface {
    readonly type: 'sound' | 'image';
    readonly src: string;
}

/**
 * How carefully a topic must be handled, from sensitive_topics.md. Safety and redirect topics are
 * picked up by their own matching stages before ordinary keyword matching.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * const level: HandlingLevelType = 'careful';
 */
export type HandlingLevelType = 'open' | 'careful' | 'redirect' | 'safety';

/**
 * One variant of something Freddie can say. Each entry in parts is shown as a separate chat bubble,
 * in order. The id has the form topicId.number (or fallback.number) and is shared by all its bubbles.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * const reply: ReplyInterface = {id: 'hello.1', parts: ['Hello darling!', 'Ask me anything.']};
 */
export interface ReplyInterface {
    readonly id: string;
    readonly parts: ReadonlyArray<string>;
    readonly song?: string;
    readonly media?: MediaInterface;
}

/**
 * A button offered when Freddie asks a question. Tapping it sends the label as the user's message;
 * typing the label or one of the keywords counts as the same answer. next is the topic id to go to.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * const option: AnswerOptionInterface = {label: 'Radio Ga Ga', keywords: ['gaga'], next: 'gaga'};
 */
export interface AnswerOptionInterface {
    readonly label: string;
    readonly keywords?: ReadonlyArray<string>;
    readonly next: string;
}

/**
 * One thing Freddie can talk about. Its id is its key in the topics record. keywords select it
 * (empty means it is only reachable through an option), prompt is the text shown on a starter or
 * follow-up button, and sources point into the research and are never sent to the client.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * const topics: TopicFileInterface = {hello: {level: 'open', keywords: ['hello'], replies: [...], sources: [...]}};
 */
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

/**
 * All of Freddie's conversation data in one object: the meta file merged with every topic file.
 * This is what the validator checks at startup and what the matchers read from.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * const data = await createConversationData(CONVERSATION_META, TOPIC_FILES);
 */
export interface ConversationDataInterface {
    readonly version: 1;
    readonly starters: ReadonlyArray<string>;
    readonly fallbacks: ReadonlyArray<ReplyInterface>;
    readonly topics: Readonly<Record<string, TopicInterface>>;
}

/**
 * The shape of meta.ts: everything in the conversation data except the topics.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * export const CONVERSATION_META: MetaFileInterface = {version: 1, starters: [...], fallbacks: [...]};
 */
export type MetaFileInterface = Omit<ConversationDataInterface, 'topics'>;

/**
 * The shape of each file in data/topics: topics keyed by their id.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * export const GREETINGS_TOPICS: TopicFileInterface = {hello: {...}, introduction: {...}};
 */
export type TopicFileInterface = Readonly<Record<string, TopicInterface>>;
