/**
 * @file meta.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and JSDoc by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 *
 * Requirements: R-ARC-5, R-CON-10, R-CON-17
 */
import type { MetaFileInterface } from 'group-4-shared';

/**
 * Top-level conversation metadata outside individual topics: schema `version`, `starters` topic
 * ids for suggested prompts, and `fallbacks` reply variants used when no match is found.
 *
 * Side Effects: None.
 *
 * How to use:
 * const data = await createConversationData(CONVERSATION_META, TOPIC_FILES);
 */
export const CONVERSATION_META: MetaFileInterface = {
	version: 1,
	starters: ['introduction', 'favourite_song'],
	fallbacks: [
		{ id: 'fallback.1', parts: ["[PLACEHOLDER] WHAT I CAN'T HEAR YOU"] },
		{ id: 'fallback.2', parts: ['[PLACEHOLDER] Could you try again?'] },
		{ id: 'fallback.3', parts: ["[PLACEHOLDER] I don't even know what you're saying..."] },
	],
};
