/**
 * @file meta.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and JSDoc by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 *
 * Requirements: R-ARC-5, R-CON-10, R-CON-17
 */
import type {MetaFileInterface} from "group-4-shared";

/**
 * The conversation data that is not topics: the data version, the topic ids offered as starter
 * buttons, and the fallback replies used when nothing matches.
 *
 * Side Effects: None.
 *
 * How to use:
 * const data = await createConversationData(CONVERSATION_META, TOPIC_FILES);
 */
export const CONVERSATION_META: MetaFileInterface = {
    version: 1,
    starters: ['introduction', 'favourite_song'],
    fallbacks: [
        {id: 'fallback.1', parts: ['[PLACEHOLDER] WHAT I CAN\'T HEAR YOU']},
        {id: 'fallback.2', parts: ['[PLACEHOLDER] Could you try again?']},
        {id: 'fallback.3', parts: ['[PLACEHOLDER] I don\'t even know what you\'re saying...']}
    ]
};
