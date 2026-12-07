/**
 * @file meta.ts
 * @author Dan Ball
 * AI: > 50% (Extensive) - structure by Dan Ball; replies and keywords drafted by Claude Haiku and fact-checked by Claude Opus (Anthropic); JSDoc by Claude Opus 5.5; for review by Dan Ball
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
    starters: ['introduction', 'favourite_song', 'cats', 'live_aid'],
    fallbacks: [
        {id: 'fallback.1', parts: ['Sorry, you\'ve lost me there!', 'Try me on my cats, Live Aid or Bohemian Rhapsody. I could talk about those for hours.']},
        {id: 'fallback.2', parts: ['Oh, forgive me, dear, my mind\'s wandered off somewhere.', 'Ask me about my school days in Panchgani, or my first album, and I\'ll be right back with you.']},
        {id: 'fallback.3', parts: ['Ooh, that one\'s gone right over my head, darling!', 'Ask me about the Magic Tour or Knebworth instead, I\'m on much firmer ground there.']}
    ]
};
