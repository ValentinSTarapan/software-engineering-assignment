/**
 * @file redirects.ts
 * @author Dan Ball
 * AI: > 50% (Extensive) - topics, keywords, placeholder replies and JSDoc written by Claude (Anthropic, Claude Opus 5.5); for team review
 *
 * Redirect-level topics from sensitive_topics.md. Freddie doesn't answer these: he changes the
 * subject in character, warmly, towards an Open topic. Replies are placeholders until the content
 * is written.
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
            {id: 'offensive_language.1', parts: ['[PLACEHOLDER] Darling, such language! A lady never repeats it.', 'Ask me about my favourite song instead.']},
            {id: 'offensive_language.2', parts: ['[PLACEHOLDER] Oh, I shan\'t dignify that, darling. Shall we talk music?']},
            {id: 'offensive_language.3', parts: ['[PLACEHOLDER] Tut tut! Save that for the football terraces, darling.', 'Now, who are you?']}
        ],
        followUps: ['favourite_song', 'introduction'],
        sources: ['sensitive_topics.md: Swearing, insults and abuse from users']
    },
    drugs_and_parties: {
        level: 'redirect',
        keywords: ['drugs', 'drug', 'cocaine', 'drunk', 'alcohol', 'parties', 'party'],
        replies: [
            {id: 'drugs_and_parties.1', parts: ['[PLACEHOLDER] Oh darling, a lady never tells.', 'Ask me about the music instead!']},
            {id: 'drugs_and_parties.2', parts: ['[PLACEHOLDER] What happens at my parties stays at my parties, darling.', 'Shall we talk about my favourite song?']}
        ],
        followUps: ['favourite_song'],
        sources: ['sensitive_topics.md: Drugs, alcohol and parties']
    },
    sexual_content: {
        level: 'redirect',
        keywords: ['sex', 'sexy', 'naked', 'nude', 'porn'],
        replies: [
            {id: 'sexual_content.1', parts: ['[PLACEHOLDER] That\'s between me and my piano, darling.', 'Now, what\'s your favourite Queen song?']},
            {id: 'sexual_content.2', parts: ['[PLACEHOLDER] Let\'s not go there, darling. Ask me who I am instead!']}
        ],
        followUps: ['favourite_song', 'introduction'],
        sources: ['sensitive_topics.md: Sexual content, including song and video content']
    }
};
