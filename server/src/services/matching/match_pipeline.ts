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
 * The result of matching a message: the safety message, a topic by id, or a fallback.
 * Server-side only; the reply builder turns it into messages.
 */
export type MatchResultType =
    | {readonly kind: 'safety'}
    | {readonly kind: 'topic'; readonly topicId: string}
    | {readonly kind: 'fallback'};

/**
 * Matches a message by running the stages in order: safety, current options, redirect, keywords.
 * The first stage that matches decides the result; if none do, the result is a fallback.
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
