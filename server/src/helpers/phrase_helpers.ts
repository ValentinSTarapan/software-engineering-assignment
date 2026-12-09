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
import { normaliseText } from './text_normaliser.ts';

/**
 * Minimum normalized character length required on `cleanTarget` before single-character edit
 * distance is allowed; shorter words require an exact match so short words like "hi" do not
 * match "he".
 */
const MIN_CLOSE_MATCH_LENGTH = 5;

/**
 * Checks whether `text` contains `phrase` as whole words after normalizing both strings with
 * `normaliseText`. Returns `false` if the normalized phrase is empty.
 *
 * @param {string} text - Input text to search within.
 * @param {string} phrase - Target word or phrase to match as whole words.
 * @returns {boolean} `true` if `phrase` appears as a whole word/phrase in `text`.
 *
 * Side Effects: None.
 *
 * How to use:
 * containsPhrase('Who are you, darling?', 'who are you');
 * returns true
 */
export function containsPhrase(text: string, phrase: string): boolean {
	if (normaliseText(phrase) === '') return false;
	return ` ${normaliseText(text)} `.includes(` ${normaliseText(phrase)} `);
}

/**
 * Checks whether `word` matches `target` or is within one single-character insertion, deletion, or
 * substitution after normalization. Targets shorter than `MIN_CLOSE_MATCH_LENGTH` must match
 * `cleanWord` exactly.
 *
 * @param {string} word - Candidate word from the user's message.
 * @param {string} target - Expected keyword or target word.
 * @returns {boolean} `true` if `word` is an exact match or a valid single-edit close match.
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

	return (
		isOneLetterRemoved(cleanTarget, cleanWord) ||
		isOneLetterRemoved(cleanWord, cleanTarget) ||
		differsByOneLetter(cleanWord, cleanTarget)
	);
}

/**
 * Checks whether two strings of identical length differ at strictly one character index.
 *
 * @param {string} first - First string to compare.
 * @param {string} second - Second string to compare.
 * @returns {boolean} `true` if `first` and `second` have equal length and differ at one position.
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
 * Checks whether `shorter` equals `longer` with a single character removed at any index.
 *
 * @param {string} longer - String expected to have one extra character.
 * @param {string} shorter - String expected to match `longer` after removing one character.
 * @returns {boolean} `true` if removing one character from `longer` produces `shorter`.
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
