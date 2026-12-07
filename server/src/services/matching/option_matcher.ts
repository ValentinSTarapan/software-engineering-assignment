/**
 * @file option_matcher.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and outline comment by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */

import {type AnswerOptionInterface, type ConversationDataInterface, topicExists} from "group-4-shared";
import {containsPhrase} from "./phrase_helpers.ts";

/**
 * Outline (replace with real JSDoc once written):
 * Pipeline stage 3. Matches the message against the options of lastTopicId and returns the chosen option's next topic.
 *
 * Requirements: R-CON-13, R-CON-15, R-CON-16
 * Plan: https://claude.ai/artifact/97eSTghc7cGGuaBVichvhX
 */
function optionMatches(message:string, option:AnswerOptionInterface): boolean{
    return containsPhrase(message, option.label)
        || (option.keywords ?? []).some(keyword => containsPhrase(message, keyword));
}
export function findOptionMatch(message:string, data: ConversationDataInterface, lastTopicId: string | null): string | undefined{
    if (lastTopicId === null) return undefined;
    if (!topicExists(lastTopicId, data)) return undefined;

    const options = data.topics[lastTopicId]?.options ?? [];
    if (options.length === 0) return undefined;

    const matches = options.filter(option => optionMatches(message, option));
    return matches.length === 1 ? matches[0]?.next : undefined;
}