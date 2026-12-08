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
 * Normalises text for matching: lower case, apostrophes removed (so "don't" becomes "dont"), every
 * other run of punctuation or spaces turned into a single space, and the ends trimmed.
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
