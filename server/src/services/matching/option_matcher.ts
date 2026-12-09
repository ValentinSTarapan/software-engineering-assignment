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
 * Checks whether `message` contains `option.label` or any keyword in `option.keywords` as a
 * whole phrase.
 *
 * @param {string} message - User message text to check.
 * @param {AnswerOptionInterface} option - Answer option with label, optional keywords, and target topic.
 * @returns {boolean} `true` if the option's label or any of its keywords matches `message`.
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
 * Matches `message` against the options defined on `lastTopicId`. Returns the matched option's
 * `next` topic id only when `lastTopicId` exists, has options, and **exactly one** option matches;
 * otherwise returns `undefined` so the pipeline falls through to later stages.
 *
 * @param {string} message - User message text to evaluate.
 * @param {ConversationDataInterface} data - Conversation data containing topics and options.
 * @param {string | null} lastTopicId - Topic id of the previous Freddie message, or `null` if none.
 * @returns {string | undefined} Target `next` topic id on a unique option match, or `undefined`.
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
