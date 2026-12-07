/**
 * @file phrase_helpers.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and outline comment by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */
import {normaliseText} from "./text_normaliser.ts";

/**
 * Outline (replace with real JSDoc once written):
 * containsPhrase(text, phrase): whether the text contains the phrase as whole words, so 'hi' does not match inside 'this'. Used by every matcher.
 *
 * Requirements: R-CON-8, R-CON-20
 * Plan: https://claude.ai/artifact/97eSTghc7cGGuaBVichvhX
 */
export function containsPhrase(text:string, phrase:string): boolean{
    if(normaliseText(phrase) === "") return false;
    return ` ${normaliseText(text)} `.includes(` ${normaliseText(phrase)} `)
}
const MIN_CLOSE_MATCH_LENGTH = 5;

export function isCloseMatch(word:string, target:string):boolean{
    const cleanWord = normaliseText(word);
    const cleanTarget = normaliseText(target);
    if (cleanWord === cleanTarget) return true;
    if (cleanTarget.length < MIN_CLOSE_MATCH_LENGTH) return false;

    return isOneLetterRemoved(cleanTarget, cleanWord)
        || isOneLetterRemoved(cleanWord, cleanTarget)
        || differsByOneLetter(cleanWord, cleanTarget);
}
function differsByOneLetter(first:string, second:string):boolean{
    if (first.length !== second.length) return false;

    const differences = Array.from(first).filter((letter,i) => letter !== second[i]).length;
    return differences === 1;
}
function isOneLetterRemoved(longer:string, shorter:string):boolean{
    if (longer.length !== shorter.length + 1) return false;

    const foundDifference = Array.from(shorter).findIndex((letter,i) => letter !== longer[i]);
    const firstDifference = foundDifference === -1 ? shorter.length : foundDifference;
    return longer.slice(firstDifference + 1) === shorter.slice(firstDifference);
}