/**
 * @file topic_helpers.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - header and JSDoc by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */

import type {ConversationDataInterface} from "../conversation_data_types.js";

/**
 * Checks whether a topic id exists in the conversation data. Uses Object.hasOwn so inherited
 * names such as 'toString' never count as topics.
 *
 * Side Effects: None.
 *
 * How to use:
 * if (!topicExists(lastTopicId, data)) return undefined;
 */
export function topicExists(topicId: string, data: ConversationDataInterface): boolean {
    return Object.hasOwn(data.topics, topicId);
}
