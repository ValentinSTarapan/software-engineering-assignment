/**
 * @file option_matcher.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton, JSDoc and formatting by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 *
 * Pipeline stage 2: works out whether the user answered the question Freddie just asked.
 *
 * Requirements: R-CON-13, R-CON-15, R-CON-16
 */

import {type AnswerOptionInterface, type ConversationDataInterface, topicExists} from "group-4-shared";
import {containsPhrase} from "../../helpers/phrase_helpers.ts";

/**
 * Checks whether the message contains the option's label or any of its extra keywords.
 *
 * Side Effects: None.
 *
 * How to use:
 * optionMatches('radio ga ga obviously', {label: 'Radio Ga Ga', next: 'gaga'});
 * returns true
 */
function optionMatches(message: string, option: AnswerOptionInterface): boolean {
    return containsPhrase(message, option.label)
        || (option.keywords ?? []).some(keyword => containsPhrase(message, keyword));
}

/**
 * Matches the message against the options of the last topic and returns the chosen option's next
 * topic id. Returns undefined if there is no last topic, it has no options, or the message matches
 * none or several of them, so the message falls through to the later stages.
 *
 * Side Effects: None.
 *
 * How to use:
 * const topicId = findOptionMatch(message, data, request.lastTopicId);
 */
export function findOptionMatch(message: string, data: ConversationDataInterface, lastTopicId: string | null): string | undefined {
    if (lastTopicId === null) return undefined;
    if (!topicExists(lastTopicId, data)) return undefined;

    const options = data.topics[lastTopicId]?.options ?? [];
    if (options.length === 0) return undefined;

    const matches = options.filter(option => optionMatches(message, option));
    return matches.length === 1 ? matches[0]?.next : undefined;
}
