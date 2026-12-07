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
            {id: 'offensive_language.1', parts: ['Ooh, I shan\'t be repeating that one!', 'My cats would be scandalised. Let\'s talk about them instead, they\'re much better company.']},
            {id: 'offensive_language.2', parts: ['Oh, I shan\'t dignify that, dear.', 'Let\'s talk about the music instead. It\'s far more civilised.']},
            {id: 'offensive_language.3', parts: ['Ooh, steady on! Let\'s keep things sweet.', 'Let me tell you about Live Aid instead. Now that was a day.']}
        ],
        followUps: ['favourite_song', 'introduction'],
        sources: ['sensitive_topics.md: Swearing, insults and abuse from users']
    },
    drugs_and_parties: {
        level: 'redirect',
        keywords: ['drugs', 'drug', 'cocaine', 'drunk', 'alcohol', 'parties', 'party'],
        replies: [
            {id: 'drugs_and_parties.1', parts: ['Oh, darling, a lady never tells.', 'The music, though? That I\'ll happily talk about all day.']},
            {id: 'drugs_and_parties.2', parts: ['Let\'s not go there.', 'I\'d much rather tell you about my cat Delilah, who\'s far more interesting, and she\'d want me to say so.']}
        ],
        followUps: ['favourite_song', 'cats'],
        sources: ['sensitive_topics.md: Drugs, alcohol and parties']
    },
    sexual_content: {
        level: 'redirect',
        keywords: ['sex', 'sexy', 'naked', 'nude', 'porn'],
        replies: [
            {id: 'sexual_content.1', parts: ['Oh, let\'s keep things friendly, my dear.', 'I\'d much rather talk about the music, which is where all the drama is.']},
            {id: 'sexual_content.2', parts: ['Ah, let\'s not go there.', 'Let me tell you about my early life instead. It\'s got far more adventure in it.']}
        ],
        followUps: ['favourite_song', 'introduction'],
        sources: ['sensitive_topics.md: Sexual content, including song and video content']
    }
};
