/**
 * @file phrase_helpers.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton, JSDoc and formatting by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 *
 * Shared helpers for comparing text: whole-word phrase matching, used by every matcher, and
 * small-typo tolerance, used only by the keyword matcher.
 *
 * Requirements: R-CON-8, R-CON-9, R-CON-20
 */
import {normaliseText} from "./text_normaliser.ts";

/**
 * The shortest word that typo tolerance applies to. Shorter words must match exactly, so "hi"
 * never matches "he".
 */
const MIN_CLOSE_MATCH_LENGTH = 5;

/**
 * Checks whether the text contains the phrase as whole words, so 'hi' does not match inside
 * 'this'. Both are normalised first. An empty phrase never matches.
 *
 * Side Effects: None.
 *
 * How to use:
 * containsPhrase('Who are you, darling?', 'who are you');
 * returns true
 */
export function containsPhrase(text: string, phrase: string): boolean {
    if (normaliseText(phrase) === "") return false;
    return ` ${normaliseText(text)} `.includes(` ${normaliseText(phrase)} `);
}

/**
 * Checks whether a word is the target or one letter away from it: one letter added, removed or
 * changed. Targets shorter than MIN_CLOSE_MATCH_LENGTH must match exactly.
 *
 * Side Effects: None.
 *
 * How to use:
 * isCloseMatch('helloo', 'hello');
 * returns true
 */
export function isCloseMatch(word: string, target: string): boolean {
    const cleanWord = normaliseText(word);
    const cleanTarget = normaliseText(target);
    if (cleanWord === cleanTarget) return true;
    if (cleanTarget.length < MIN_CLOSE_MATCH_LENGTH) return false;

    return isOneLetterRemoved(cleanTarget, cleanWord)
        || isOneLetterRemoved(cleanWord, cleanTarget)
        || differsByOneLetter(cleanWord, cleanTarget);
}

/**
 * Checks whether two words of the same length differ in exactly one position.
 *
 * Side Effects: None.
 *
 * How to use:
 * differsByOneLetter('queen', 'queem');
 * returns true
 */
function differsByOneLetter(first: string, second: string): boolean {
    if (first.length !== second.length) return false;

    const differences = Array.from(first).filter((letter, index) => letter !== second[index]).length;
    return differences === 1;
}

/**
 * Checks whether the shorter word is the longer word with exactly one letter taken out.
 *
 * Side Effects: None.
 *
 * How to use:
 * isOneLetterRemoved('mercury', 'mercry');
 * returns true
 */
function isOneLetterRemoved(longer: string, shorter: string): boolean {
    if (longer.length !== shorter.length + 1) return false;

    const foundDifference = Array.from(shorter).findIndex((letter, index) => letter !== longer[index]);
    const firstDifference = foundDifference === -1 ? shorter.length : foundDifference;
    return longer.slice(firstDifference + 1) === shorter.slice(firstDifference);
}
