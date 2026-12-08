/**
 * @file keyword_matcher.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton, JSDoc and formatting by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 *
 * Pipeline stage 4: scores every topic by the keywords found in the message and picks the best.
 *
 * Requirements: R-CON-8, R-CON-9
 */
import {containsPhrase, isCloseMatch} from "../../helpers/phrase_helpers.ts";
import {normaliseText} from "../../helpers/text_normaliser.ts";
import type {ConversationDataInterface, TopicInterface} from "group-4-shared";

/**
 * The score for a keyword found only through typo tolerance. Half an exact one-word match, so a
 * correctly spelt keyword in another topic wins.
 */
const TYPO_MATCH_SCORE = 0.5;

/**
 * One topic's score for a message, and whether the user has seen that topic already.
 */
interface TopicScoreInterface {
    readonly topicId: string;
    readonly score: number;
    readonly seen: boolean;
}

/**
 * Counts the words in a keyword after normalising it, so a multi-word keyword can be worth more.
 *
 * Side Effects: None.
 *
 * How to use:
 * countWords('favourite song');
 * returns 2
 */
function countWords(word: string): number {
    return normaliseText(word).split(` `).length;
}

/**
 * Checks whether any word in the message is a close match (one letter off) for the keyword.
 *
 * Side Effects: None.
 *
 * How to use:
 * hasCloseWord('helloo there', 'hello');
 * returns true
 */
function hasCloseWord(message: string, keyword: string): boolean {
    return normaliseText(message).split(` `).some(word => isCloseMatch(word, keyword));
}

/**
 * Scores one keyword against a message: its word count for an exact whole-word match,
 * TYPO_MATCH_SCORE for a close match, or 0.
 *
 * Side Effects: None.
 *
 * How to use:
 * scoreKeyword('whats your favourite song', 'favourite song');
 * returns 2
 */
export function scoreKeyword(message: string, keyword: string): number {
    if (containsPhrase(message, keyword)) return countWords(keyword);
    if (hasCloseWord(message, keyword)) return TYPO_MATCH_SCORE;
    return 0;
}

/**
 * Scores a topic against a message by adding up the scores of all its keywords.
 *
 * Side Effects: None.
 *
 * How to use:
 * const score = scoreTopic(message, data.topics.hello);
 */
function scoreTopic(message: string, topic: TopicInterface): number {
    return topic.keywords.map(keyword => scoreKeyword(message, keyword)).reduce((total, score) => total + score, 0);
}

/**
 * Checks whether one scored topic beats the current best: a higher score wins, and on a tie an
 * unseen topic beats a seen one. On a full tie the earlier topic in the data stays best.
 *
 * Side Effects: None.
 *
 * How to use:
 * entries.reduce((best, entry) => isBetter(entry, best) ? entry : best);
 */
function isBetter(entry: TopicScoreInterface, best: TopicScoreInterface): boolean {
    if (entry.score !== best.score) return entry.score > best.score;
    return best.seen && !entry.seen;
}

/**
 * Finds the topic whose keywords best match the message. Returns undefined if no topic scores
 * above 0, so the message goes to a fallback.
 *
 * Side Effects: None.
 *
 * How to use:
 * const topicId = findBestTopic(message, data, request.seenTopicIds);
 */
export function findBestTopic(message: string, data: ConversationDataInterface, seenTopicIds: ReadonlyArray<string>): string | undefined {
    const entries: ReadonlyArray<TopicScoreInterface> = Object.entries(data.topics)
        .map(([topicId, topic]) => ({
            topicId,
            score: scoreTopic(message, topic),
            seen: seenTopicIds.includes(topicId),
        }))
        .filter(entry => entry.score > 0);
    if (entries.length === 0) return undefined;

    return entries.reduce((best, entry) => isBetter(entry, best) ? entry : best).topicId;
}
