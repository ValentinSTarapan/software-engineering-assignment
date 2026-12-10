/**
 * @file safety_matcher.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton, JSDoc and formatting by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 *
 * Pipeline stage 1: spots messages that suggest the user may be at risk.
 *
 * Requirements: R-CON-24
 */
import {SAFETY_PHRASES} from "../../data/safety.ts";
import {containsPhrase} from "../../helpers/phrase_helpers.ts";

/**
 * Checks whether `message` contains any phrase from `SAFETY_PHRASES` as a whole phrase, with no
 * typo tolerance and no song-lyric exceptions.
 *
 * @param {string} message - User message text to evaluate for safety concerns.
 * @returns {boolean} `true` if a safety phrase is found in `message`.
 *
 * Side Effects: None.
 *
 * How to use:
 * if (isSafetyConcern(message)) return {kind: 'safety'};
 */
export function isSafetyConcern(message: string): boolean {
    return SAFETY_PHRASES.some(phrase => containsPhrase(message, phrase));
}
