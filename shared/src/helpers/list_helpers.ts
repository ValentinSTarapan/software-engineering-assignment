/**
 * @file list_helpers.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - JSDoc by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */

/**
 * Finds the values that appear more than once in a list. Each repeated value is listed once.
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
