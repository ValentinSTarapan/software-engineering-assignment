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
 * Optional sound or image asset associated with a reply variant.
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
 * Sensitivity/handling tier for a topic from `sensitive_topics.md`. Safety and redirect topics
 * are handled in dedicated matcher stages ahead of standard keyword matching.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * const level: HandlingLevelType = 'careful';
 */
export type HandlingLevelType = 'open' | 'careful' | 'redirect' | 'safety';

/**
 * Single reply variant for a topic or fallback list. Each string in `parts` renders as an
 * ordered chat bubble, and `id` (`<topicId>.<number>` or `fallback.<number>`) identifies the
 * variant across all bubbles generated from it.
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
 * Interactive answer choice offered when Freddie asks a question. Selecting `label` or matching
 * `label` or `keywords` in user text routes to the target topic in `next`.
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
 * Definition of a single conversation topic keyed by its topic id in `topics`. Empty `keywords`
 * means the topic is only entered via an option or redirect, `prompt` provides button text for
 * starters/follow-ups, and `sources` holds research citations kept server-side.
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
 * Complete merged conversation dataset containing metadata (`version`, `starters`, `fallbacks`)
 * and all `topics` keyed by topic id, used for startup validation and runtime matching.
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
 * Shape of conversation metadata (`meta.ts`), consisting of `ConversationDataInterface`
 * without the merged `topics` map.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * export const CONVERSATION_META: MetaFileInterface = {version: 1, starters: [...], fallbacks: [...]};
 */
export type MetaFileInterface = Omit<ConversationDataInterface, 'topics'>;

/**
 * Shape of an individual topic module under `data/topics/`, mapping topic ids to `TopicInterface`
 * entries.
 *
 * Side Effects: None. Type only.
 *
 * How to use:
 * export const GREETINGS_TOPICS: TopicFileInterface = {hello: {...}, introduction: {...}};
 */
export type TopicFileInterface = Readonly<Record<string, TopicInterface>>;
