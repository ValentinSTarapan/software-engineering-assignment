/**
 * @file redirect_matcher.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton, JSDoc and formatting by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 *
 * Pipeline stage 3: finds swearing and Redirect-level topics, which Freddie steers away from in
 * character instead of answering.
 *
 * Requirements: R-CON-20, R-CON-21, R-CON-22
 */
import type {ConversationDataInterface, TopicInterface} from "group-4-shared";
import {OFFENSIVE_WORDS} from "../../data/safety.ts";
import {OFFENSIVE_TOPIC_ID} from "../../data/topics/redirects.ts";
import {containsPhrase} from "../../helpers/phrase_helpers.ts";

/**
 * Returns the offensive-language topic id if the message contains an offensive word, otherwise the
 * id of the first Redirect-level topic whose keywords appear in the message, or undefined if none
 * do. All matching is whole words, with no typo tolerance.
 *
 * Side Effects: None.
 *
 * How to use:
 * const topicId = findRedirectMatch(message, data);
 */
export function findRedirectMatch(message: string, data: ConversationDataInterface): string | undefined {
    if (containsOffensiveWord(message)) {
        return OFFENSIVE_TOPIC_ID;
    }

    const found = Object.entries(data.topics).find(([, topic]) => isRedirectTopicFor(message, topic));
    return found?.[0];
}

/**
 * Checks whether the message contains any word from the offensive word list.
 *
 * Side Effects: None.
 *
 * How to use:
 * if (containsOffensiveWord(message)) { ... }
 */
function containsOffensiveWord(message: string): boolean {
    return OFFENSIVE_WORDS.some(word => containsPhrase(message, word));
}

/**
 * Checks whether the topic is Redirect-level and one of its keywords appears in the message.
 *
 * Side Effects: None.
 *
 * How to use:
 * isRedirectTopicFor('do you like cocaine', data.topics.drugs_and_parties);
 * returns true
 */
function isRedirectTopicFor(message: string, topic: TopicInterface): boolean {
    return topic.level === 'redirect' && topic.keywords.some(keyword => containsPhrase(message, keyword));
}
