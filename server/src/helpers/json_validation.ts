/**
 * @file json_validation.ts
 * @author Sorin Tarapan
 * @AI: 20% - JSDocs drafted with Claude and reviewed by the author; no AI-written logic
 */

import type { ResponseTreeType } from "../types/tree_types.ts";

/**
 * Parses the raw text of the responses file as JSON.
 *
 * Side Effects:
 * - None
 *
 * How to use:
 * const parsed = parseResponseTree(fileText);
 * if (parsed instanceof Error) { ... }
 *
 * @author Sorin Tarapan
 * @param {string} jsonText - Raw JSON text to parse.
 * @returns {unknown} The parsed value, or an `Error` if the text is not valid JSON.
 * @export
 */
export function parseResponseTree(jsonText: string): unknown {
    try {
        return JSON.parse(jsonText) as unknown;
    } catch (_) {
        return Error(`INVALID JSON: "${jsonText}"`);
    }
}

/**
 * Type guard that checks whether a value has the top-level shape of a response tree.
 * Only the presence of the `topics` and `answer` keys is checked, not their contents.
 *
 * Side Effects:
 * - None
 *
 * How to use:
 * if (isResponseTree(parsed)) { const topics = parsed.topics; }
 *
 * @author Sorin Tarapan
 * @param {unknown} value - The value to check.
 * @returns {value is ResponseTreeType} True if the value is an object with `topics` and `answer` properties.
 * @export
 */
export function isResponseTree(value: unknown): value is ResponseTreeType {
    return typeof value === 'object'
        && value !== null
        && 'topics' in value
        && 'answer' in value;
}

/**
 * Normalises text so that messages can be compared reliably: lowercases it,
 * removes punctuation and symbols (keeping letters and numbers from any language),
 * collapses repeated whitespace into single spaces and trims both ends.
 *
 * Side Effects:
 * - None
 *
 * How to use:
 * normaliseText('  Hello,   Freddie! '); // returns 'hello freddie'
 *
 * @author Sorin Tarapan
 * @param {string} text - The text to normalise.
 * @returns {string} The normalised text.
 * @export
 */
export function normaliseText(text: string): string {
    return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}