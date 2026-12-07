/**
 * @file meta.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and outline comment by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */

/**
 * Outline (replace with real JSDoc once written):
 * The conversation data that is not topics: version, starter topic ids and fallback replies. Typed as MetaFileInterface.
 *
 * Requirements: R-ARC-5, R-CON-10, R-CON-17
 * Plan: https://claude.ai/artifact/97eSTghc7cGGuaBVichvhX
 */
import type {MetaFileInterface} from "group-4-shared";

export const CONVERSATION_META: MetaFileInterface = {
    version: 1,
    starters: ['introduction', 'favourite_song'],
    fallbacks:[
        {id:'fallback.1', parts:['[PLACEHOLDER] WHAT I CAN\'T HEAR YOU']},
        {id:'fallback.2', parts:['[PLACEHOLDER] Could you try again?']},
        {id:'fallback.3', parts:['[PLACEHOLDER] I don\'t even know what you\'re saying...']}
    ]}