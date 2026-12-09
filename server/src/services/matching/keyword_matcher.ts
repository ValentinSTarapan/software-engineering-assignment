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
 * Score awarded when a keyword matches only via one-character typo tolerance rather than an exact
 * whole-word phrase match, so exact matches outrank typo matches.
 */
const TYPO_MATCH_SCORE = 0.5;

/**
 * Scoring summary for a single topic against a user message, including whether it was already seen.
 */
interface TopicScoreInterface {
    readonly topicId: string;
    readonly score: number;
    readonly seen: boolean;
}

/**
 * Normalises `word` and returns how many space-separated tokens it contains, giving longer phrases
 * higher weight when matched as whole words.
 *
 * @param {string} word - Keyword or phrase whose normalized word count is measured.
 * @returns {number} Number of words in the normalized string.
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
 * Normalises `message`, splits it on single spaces, and checks whether any token is within one
 * edit (`isCloseMatch`) of `keyword`.
 *
 * @param {string} message - Raw or normalized user message text.
 * @param {string} keyword - Candidate keyword to compare against individual message words.
 * @returns {boolean} `true` if at least one word in `message` is a close match to `keyword`.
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
 * Computes the score for a single `keyword` against `message`: full normalized word count for an
 * exact whole-word phrase match, `TYPO_MATCH_SCORE` for a single-word close match, or `0`.
 *
 * @param {string} message - User message text to evaluate.
 * @param {string} keyword - Keyword or phrase to search for.
 * @returns {number} Match score for this keyword (`0`, `0.5`, or the keyword's word count).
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
 * Sums `scoreKeyword` across all keywords defined on `topic`.
 *
 * @param {string} message - User message text to score against.
 * @param {TopicInterface} topic - Topic whose `keywords` list is evaluated.
 * @returns {number} Total keyword score for the topic.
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
 * Compares a candidate scored topic against the current best: higher `score` wins; on equal
 * scores, an unseen topic (`!entry.seen`) beats a seen one (`best.seen`); on a full tie, `false`
 * keeps `best` (earlier in `data.topics` order).
 *
 * @param {TopicScoreInterface} entry - Candidate topic score entry.
 * @param {TopicScoreInterface} best - Current highest-ranked topic score entry.
 * @returns {boolean} `true` if `entry` should replace `best`.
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
 * Finds the topic id with the highest positive keyword score for `message`, or `undefined` if no
 * topic scores above `0`.
 *
 * @param {string} message - User message text to match.
 * @param {ConversationDataInterface} data - Conversation data containing candidate topics.
 * @param {ReadonlyArray<string>} seenTopicIds - Topic ids already visited in the conversation.
 * @returns {string | undefined} Winning topic id, or `undefined` when nothing matches.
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
