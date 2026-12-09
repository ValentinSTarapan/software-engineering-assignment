/**
 * @file text_normaliser.ts
 * @author Dan Ball + Sorin Tarapan
 * AI: 1% - 20% (Assisted) - file skeleton, JSDoc and formatting by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 *
 * Puts text into one standard form so messages and keywords can be compared fairly.
 *
 * Requirements: R-CON-7
 */

/**
 * Normalizes `text` for fair comparison by converting to lowercase, stripping punctuation and
 * symbols outside Unicode letters/numbers/whitespace (removing apostrophes such as `don't` ->
 * `dont`), collapsing consecutive whitespace into a single space, and trimming leading/trailing
 * spaces.
 *
 * @param {string} text - Raw input string to normalize.
 * @returns {string} Normalized string suitable for phrase and keyword matching.
 *
 * Side Effects: None.
 *
 * How to use:
 * normaliseText("Don't stop me NOW!");
 * returns 'dont stop me now'
 */
export function normaliseText(text: string): string {
	return text
		.toLowerCase()
		.replace(/[^\p{L}\p{N}\s]/gu, '')
		.replace(/\s+/g, ' ')
		.trim();
}
