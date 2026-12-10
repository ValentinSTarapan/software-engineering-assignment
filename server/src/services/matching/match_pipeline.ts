/**
 * @file match_pipeline.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton, JSDoc and formatting by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 *
 * Runs the matching stages in priority order and decides what kind of reply a message gets.
 *
 * Requirements: R-CON-8, R-CON-10, R-CON-15, R-CON-16, R-CON-20, R-CON-21, R-CON-24
 */

import type {ChatRequestInterface, ConversationDataInterface} from "group-4-shared";
import {isSafetyConcern} from "./safety_matcher.ts";
import {findOptionMatch} from "./option_matcher.ts";
import {findRedirectMatch} from "./redirect_matcher.ts";
import {findBestTopic} from "./keyword_matcher.ts";

/**
 * Discriminated union representing the outcome of running the matching pipeline on a message.
 * Consumed server-side by `buildReply` to produce `MessageType` replies.
 */
export type MatchResultType =
    | {readonly kind: 'safety'}
    | {readonly kind: 'topic'; readonly topicId: string}
    | {readonly kind: 'fallback'};

/**
 * Evaluates `request.message.text` through the pipeline in order: safety concern, active topic
 * option match, redirect match, and best keyword match, returning `'fallback'` if none match.
 *
 * @param {ChatRequestInterface} request - Incoming chat request including message and context ids.
 * @param {ConversationDataInterface} data - Conversation data containing topics and options.
 * @returns {Promise<MatchResultType>} Resolved match result indicating safety, topic, or fallback.
 *
 * Side Effects: None.
 *
 * How to use:
 * const result = await matchMessage(request, data);
 * const response = await buildReply(result, data, request);
 */
export async function matchMessage(request: ChatRequestInterface, data: ConversationDataInterface): Promise<MatchResultType> {
    const text = request.message.text;
    if (isSafetyConcern(text)) return {kind: 'safety'};
    const topicId = findOptionMatch(text, data, request.lastTopicId) ?? findRedirectMatch(text, data) ?? findBestTopic(text, data, request.seenTopicIds);
    if (topicId === undefined) return {kind: 'fallback'};
    return {kind: 'topic', topicId};
}
