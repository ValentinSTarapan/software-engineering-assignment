/**
 * @file safety_matcher.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and outline comment by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */
import {SAFETY_PHRASES} from "../../data/safety.ts";
import {containsPhrase} from "./phrase_helpers.ts";
/**
 * Outline (replace with real JSDoc once written):
 * Pipeline stage 1. Finds safety-level topics by phrase, without being set off by song lyrics. Rules still open (plan section 02).
 *
 * Requirements: R-CON-24
 * Plan: https://claude.ai/artifact/97eSTghc7cGGuaBVichvhX
 */
export function isSafetyConcern(message: string):boolean{
    return SAFETY_PHRASES.some(phrase => containsPhrase(message, phrase))
}