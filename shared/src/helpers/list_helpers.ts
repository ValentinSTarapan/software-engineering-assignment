/**
 * @file list_helpers.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - JSDoc by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */

/**
 * Returns each string in `values` that occurs more than once, deduplicated so every repeated
 * value appears once in the returned array.
 *
 * @param {ReadonlyArray<string>} values - Input list of strings to scan for duplicates.
 * @returns {ReadonlyArray<string>} Unique list of strings that appeared at least twice.
 *
 * Side Effects: None.
 *
 * How to use:
 * findRepeatedValues(['a', 'b', 'a', 'a']);
 * returns ['a']
 */
export function findRepeatedValues(values: ReadonlyArray<string>): ReadonlyArray<string> {
	const repeatValues: ReadonlyArray<string> = values.filter((value, index) => index !== values.indexOf(value));
	const uniqueRepeatValues: ReadonlySet<string> = new Set(repeatValues);
	return Array.from(uniqueRepeatValues);
}
