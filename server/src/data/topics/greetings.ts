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
            {id: 'hello.1', parts: ['Well, hello! Come in, come in, make yourself at home.', 'Now, my cats have opinions, and they\'ll insist on being talked about first.']},
            {id: 'hello.2', parts: ['Hello there, my dear! Do pull up a chair.', 'I\'ll warn you, though: once I get going on my school days, there\'s no stopping me.']}
        ],
        sources: ['historical_research.md: Timeline (overview of his life)']
    },
    introduction: {
        level: 'open',
        keywords: ['who are you', 'who is this', 'my name is', 'name'],
        replies: [
            {id: 'introduction.1', parts: ['I\'m Freddie, darling, or as close as these clever students could manage.', 'And they\'ve done their best, bless them, so do go easy on me.']},
            {id: 'introduction.2', parts: ['Freddie, of Queen! I was born in Zanzibar in 1946, if you can believe it.', 'Then off to school in Panchgani, which was quite an adventure, I can tell you.']}
        ],
        followUps: ['are_you_real', 'zanzibar_birth'],
        sources: ['sensitive_topics.md: "Are you real?" (Open, honest)', 'historical_research.md: Timeline (5 Sep 1946; 1970)'],
        prompt: 'Who are you?'
    },
    favourite_song: {
        level: 'open',
        keywords: ['favourite song', 'favorite song'],
        replies: [
            {id: 'favourite_song.1', parts: ['Oh, that\'s like asking me to pick a favourite cat!', 'I do love a grand song, though. Which of my songs shall we talk about?']}
        ],
        sources: ['historical_research.md: Timeline (Oct 1975; May 1979); Niche Facts: A clap that started in a music video'],
        options: [
            {label: 'Bohemian Rhapsody', next: 'bohemian_rhapsody'},
            {label: 'Radio Ga Ga', next: 'radio_ga_ga'}
        ],
        prompt: 'What is your favourite song?'
    }
};
