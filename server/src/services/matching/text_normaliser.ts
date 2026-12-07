/**
 * @file text_normaliser.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and outline comment by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */

/**
 * Outline (replace with real JSDoc once written):
 * Normalises text for matching: lower case, punctuation removed, spaces tidied. Applied to user messages and to keywords at load.
 *
 * Requirements: R-CON-7
 * Plan: https://claude.ai/artifact/97eSTghc7cGGuaBVichvhX
 */
export function normaliseText(text: string):string{
    return text.toLowerCase().replace(/['’]/g,"").replace(/[^a-z0-9]+/g, " ").trim();
}