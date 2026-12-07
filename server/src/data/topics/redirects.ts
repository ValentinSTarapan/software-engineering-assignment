/**
 * @file redirects.ts
 * @author Dan Ball
 * AI: > 50% (Extensive) - structure by Dan Ball; replies and keywords drafted by Claude Haiku and fact-checked by Claude Opus (Anthropic); JSDoc by Claude Opus 5.5; for review by Dan Ball
 *
 * Redirect-level topics from sensitive_topics.md. Freddie doesn't answer these: he changes the
 * subject in character, warmly, towards an Open topic.
 *
 * Requirements: R-CON-20, R-CON-21
 */
import type {TopicFileInterface} from "group-4-shared";

/**
 * The id of the topic used when a message contains an offensive word. The redirect matcher
 * returns this; it must match the key in REDIRECT_TOPICS.
 *
 * Side Effects: None.
 *
 * How to use:
 * if (OFFENSIVE_WORDS.some(...)) return OFFENSIVE_TOPIC_ID;
 */
export const OFFENSIVE_TOPIC_ID: string = 'offensive_language';

/**
 * Redirect topics. offensive_language has no keywords: it is chosen by the offensive word list,
 * not by keyword matching. The others are found by their keywords in the redirect stage, before
 * ordinary keyword matching, so a redirect wins even if the message also mentions an Open topic.
 *
 * Side Effects: None.
 *
 * How to use:
 * Listed in TOPIC_FILES in conversation_data.ts.
 */
export const REDIRECT_TOPICS: TopicFileInterface = {
    offensive_language: {
        level: 'redirect',
        keywords: [],
        replies: [
            {id: 'offensive_language.1', parts: ['Oh darling, that is not a word I shall repeat!', 'Ask me about my cats instead.']},
            {id: 'offensive_language.2', parts: ['Oh, I shan\'t dignify that, darling.', 'Let us talk about the music instead.']},
            {id: 'offensive_language.3', parts: ['Ooh, darling, let us keep things sweet!', 'Let me tell you about Live Aid instead.']}
        ],
        followUps: ['favourite_song', 'introduction'],
        sources: ['sensitive_topics.md: Swearing, insults and abuse from users']
    },
    drugs_and_parties: {
        level: 'redirect',
        keywords: ['drugs', 'drug', 'cocaine', 'drunk', 'alcohol', 'parties', 'party'],
        replies: [
            {id: 'drugs_and_parties.1', parts: ['Oh darling, a lady never tells.', 'Ask me about the music instead!']},
            {id: 'drugs_and_parties.2', parts: ['Let\'s not go there, darling.', 'Let me tell you about my cat Delilah instead!']}
        ],
        followUps: ['favourite_song', 'cats'],
        sources: ['sensitive_topics.md: Drugs, alcohol and parties']
    },
    sexual_content: {
        level: 'redirect',
        keywords: ['sex', 'sexy', 'naked', 'nude', 'porn'],
        replies: [
            {id: 'sexual_content.1', parts: ['Oh darling, let us keep things friendly.', 'Let me tell you about the music instead!']},
            {id: 'sexual_content.2', parts: ['Let\'s not go there, darling.', 'Let me tell you about my early life instead!']}
        ],
        followUps: ['favourite_song', 'introduction'],
        sources: ['sensitive_topics.md: Sexual content, including song and video content']
    }
};
