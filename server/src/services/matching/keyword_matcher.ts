/**
 * @file keyword_matcher.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and outline comment by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */
import {containsPhrase, isCloseMatch} from "./phrase_helpers.ts";
import {normaliseText} from "./text_normaliser.ts";

/**
 * Outline (replace with real JSDoc once written):
 * Pipeline stage 4. Scores topics by keyword hits with small-typo tolerance and returns the best topic above a minimum score. Rules still open (plan section 02).
 *
 * Requirements: R-CON-8, R-CON-9
 * Plan: https://claude.ai/artifact/97eSTghc7cGGuaBVichvhX
 */
const TYPO_MATCH_SCORE = 0.5

function countWords(word:string):number{
    return normaliseText(word).split(` `).length;
}
function hasCloseWord(message:string, keyword:string):boolean{
    return (normaliseText(message).split(` `).some(word => isCloseMatch(word,keyword)))
}
export function scoreKeyword(message: string, keyword:string):number{
    if (containsPhrase(message, keyword)) return countWords(keyword);
    if (hasCloseWord(message,keyword)){return TYPO_MATCH_SCORE}
    return 0;
}
