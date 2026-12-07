/**
 * @file match_pipeline.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and outline comment by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */

import type {ChatRequestInterface, ConversationDataInterface} from "group-4-shared";
import {isSafetyConcern} from "./safety_matcher.ts";
import {findOptionMatch} from "./option_matcher.ts";
import {findRedirectMatch} from "./redirect_matcher.ts";
import {findBestTopic} from "./keyword_matcher.ts";

/**
 * Outline (replace with real JSDoc once written):
 * MatchResultType (safety | topic with id | fallback) and matchMessage(request, data), which runs the stages in priority order:
 * safety, options, redirect, keywords, fallback. The first stage that matches decides the result. The reply builder takes the result.
 *
 * Requirements: R-CON-8, R-CON-10, R-CON-15, R-CON-16, R-CON-20, R-CON-21, R-CON-24
 * Plan: https://claude.ai/artifact/97eSTghc7cGGuaBVichvhX
 */
export type MatchResultType =
    |{ readonly kind: 'safety'}
    |{ readonly kind: 'topic'; readonly topicId: string}
    |{ readonly kind: 'fallback' };
export async function matchMessage(request:ChatRequestInterface, data:ConversationDataInterface): Promise<MatchResultType>{
    const text = request.message.text;
    if (isSafetyConcern(text)) return {kind: 'safety'}
    const topicId = findOptionMatch(text, data, request.lastTopicId) ?? findRedirectMatch(text, data) ?? findBestTopic(text,data,request.seenTopicIds)
    if (topicId === undefined ){return {kind:'fallback'}}
    return {kind:'topic', topicId}
}