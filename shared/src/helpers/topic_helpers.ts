/**
 * @file topic_helpers.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - header and JSDoc by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */

import type { ConversationDataInterface } from '../conversation_data_types.js';

/**
 * Checks whether `topicId` is an own key on `data.topics` using `Object.hasOwn`, preventing
 * inherited `Object.prototype` properties (such as `'toString'`) from matching.
 *
 * @param {string} topicId - Topic identifier to look up.
 * @param {ConversationDataInterface} data - Conversation data containing `topics`.
 * @returns {boolean} `true` if `topicId` exists directly on `data.topics`, otherwise `false`.
 *
 * Side Effects: None.
 *
 * How to use:
 * if (!topicExists(lastTopicId, data)) return undefined;
 */
export function topicExists(topicId: string, data: ConversationDataInterface): boolean {
	return Object.hasOwn(data.topics, topicId);
}
