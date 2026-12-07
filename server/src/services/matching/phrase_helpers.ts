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