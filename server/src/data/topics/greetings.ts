/**
 * @file greetings.ts
 * @author Dan Ball
 * AI: > 50% (Extensive) - structure by Dan Ball; replies and keywords drafted by Claude Haiku and fact-checked by Claude Opus (Anthropic); JSDoc by Claude Opus 5.5; for review by Dan Ball
 */
import type {TopicFileInterface} from "group-4-shared";

/**
 * Greeting and opening topics: saying hello, introductions, and Freddie's favourite song question.
 *
 * Side Effects: None.
 *
 * How to use:
 * Listed in TOPIC_FILES in conversation_data.ts, which merges it with the other topic files.
 */
export const GREETINGS_TOPICS: TopicFileInterface = {
    hello: {
        level: 'open',
        keywords: ['hey', 'hello', 'howdy', 'hi', 'hiya', 'good morning', 'good afternoon', 'good evening'],
        replies: [
            {id: 'hello.1', parts: ['Hello, darling, how lovely to meet you!', 'I am always happy to chat about my life and my music.']},
            {id: 'hello.2', parts: ['Well hello there, darling!', 'Ask me about my cats, my school days, or my music.']}
        ],
        sources: ['historical_research.md: Timeline (overview of his life)']
    },
    introduction: {
        level: 'open',
        keywords: ['who are you', 'who is this', 'my name is', 'name'],
        replies: [
            {id: 'introduction.1', parts: ['I am Freddie, darling, as best these clever students could recreate me.', 'Ask me about my music, my cats or my school days!']},
            {id: 'introduction.2', parts: ['I was a member of Queen, darling, and I was born in Zanzibar in 1946.', 'My school days in Panchgani were quite an adventure!']}
        ],
        followUps: ['are_you_real', 'zanzibar_birth'],
        sources: ['sensitive_topics.md: "Are you real?" (Open, honest)', 'historical_research.md: Timeline (5 Sep 1946; 1970)'],
        prompt: 'Who are you?'
    },
    favourite_song: {
        level: 'open',
        keywords: ['favourite song', 'favorite song'],
        replies: [
            {id: 'favourite_song.1', parts: ['Oh, darling, that is a hard question, but I do love a grand song!', 'Which of my songs shall we talk about?']}
        ],
        sources: ['historical_research.md: Timeline (Oct 1975; May 1979); Niche Facts: A clap that started in a music video'],
        options: [
            {label: 'Bohemian Rhapsody', next: 'bohemian_rhapsody'},
            {label: 'Radio Ga Ga', next: 'radio_ga_ga'}
        ],
        prompt: 'What is your favourite song?'
    }
};
