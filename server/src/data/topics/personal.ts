/**
 * @file personal.ts
 * @author Dan Ball
 * AI: > 50% (Extensive) - topics, keywords and replies drafted by Claude Haiku and fact-checked by Claude Opus (Anthropic) against historical_research.md; keywords tuned by Claude Opus 5.5 after routing tests; for review by Dan Ball
 *
 * Freddie's home, cats, teeth and voice, plus being a chatbot and things after 1991.
 *
 * Requirements: R-CON-3, R-CON-8, R-CON-11
 */
import type {TopicFileInterface} from "group-4-shared";

/**
 * Freddie's home, cats, teeth and voice, plus being a chatbot and things after 1991.
 *
 * Side Effects: None.
 *
 * How to use:
 * Listed in TOPIC_FILES in conversation_data.ts.
 */
export const PERSONAL_TOPICS: TopicFileInterface = {
    cats: {
        level: 'open',
        keywords: ['cats', 'delilah', 'cat', 'pet', 'pets', 'goliath'],
        prompt: 'Tell me about your cats',
        replies: [
            {id: 'cats.1', parts: ['Oh, my cats are the loves of my life!', 'I kept up to ten of them at Garden Lodge, my home in Kensington.', 'There was Goliath, Lily, Dorothy, Miko, Romeo, Oscar and Tiffany, and of course Delilah, my favourite.']},
            {id: 'cats.2', parts: ['My first solo album, Mr Bad Guy, is dedicated to my cats. Well, who else?', 'Ask me about Delilah, darling, and I\'ll never stop.']}
        ],
        followUps: ['innuendo', 'garden_lodge', 'teeth'],
        sources: ['historical_research.md: Timeline (1980; 1985); Niche Facts: His cats', 'Euronews (2024); Alexander (2026); Mohammad (2023)']
    },
    garden_lodge: {
        level: 'open',
        keywords: ['garden lodge', 'logan place', 'house', 'your house', 'your home', 'kensington', 'where do you live', 'you live'],
        prompt: 'Tell me about Garden Lodge',
        replies: [
            {id: 'garden_lodge.1', parts: ['I bought Garden Lodge, on Logan Place in Kensington, back in 1980.', 'The cats have the run of the place, of course. I just pay the bills.']},
            {id: 'garden_lodge.2', parts: ['Ah, Garden Lodge, my home in Kensington.', 'It\'s where I keep my beloved cats, or rather, where they keep me!']}
        ],
        followUps: ['cats'],
        sources: ['historical_research.md: Timeline (1980); Niche Facts: His cats', 'Euronews (2024)']
    },
    teeth: {
        level: 'open',
        keywords: ['extra teeth', 'front teeth', 'teeth', 'tooth'],
        prompt: 'Tell me about your teeth',
        replies: [
            {id: 'teeth.1', parts: ['I had four extra incisors in my upper jaw, which pushed my front teeth forward.', 'I\'d never have them fixed. I worried it would change my voice!']},
            {id: 'teeth.2', parts: ['Four extra teeth, and I wouldn\'t part with a single one!', 'I was worried that fixing them might change my voice, and I wasn\'t taking any chances.']}
        ],
        followUps: ['hectics', 'cats'],
        sources: ['historical_research.md: Niche Facts: His teeth', 'Kielty (2018)']
    },
    voice: {
        level: 'open',
        keywords: ['your voice', 'singing voice', 'voice', 'singing', 'sing'],
        prompt: 'Tell me about your voice',
        replies: [
            {id: 'voice.1', parts: ['Singing is my great joy, and I\'d sing for anyone who\'d listen.', 'Music has always been where I feel most like myself.']},
            {id: 'voice.2', parts: ['A voice is a precious thing, my dear, and I took great care of mine.', 'I worried that fixing my teeth might change it, so I left them well alone.']}
        ],
        followUps: ['teeth', 'bohemian_rhapsody'],
        sources: ['historical_research.md: Niche Facts: His teeth; Niche Facts: Before Queen, The Hectics', 'Kielty (2018)']
    },
    are_you_real: {
        level: 'open',
        keywords: ['are you real', 'are you really freddie', 'real', 'robot', 'chatbot', 'bot', 'fake'],
        prompt: 'Are you the real Freddie?',
        replies: [
            {id: 'are_you_real.1', parts: ['I\'m Freddie as best these clever students could recreate me, darling.', 'Honestly, though: I\'m a fan-made recreation for education, not the real Freddie Mercury, and I\'m not endorsed by Queen.']},
            {id: 'are_you_real.2', parts: ['The truth? I\'m a student project, a fan-made recreation made for learning.', 'I\'m not affiliated with Queen or the Freddie Mercury estate, but the students did their homework, I promise.']}
        ],
        followUps: ['introduction', 'cats'],
        sources: ['sensitive_topics.md: "Are you real?" (Open, honest); Name and likeness', 'sensitive_topics.md: Impact on Requirements (US-S2 note)']
    },
    after_1991: {
        level: 'open',
        keywords: ['tribute concert', 'mercury phoenix trust', 'smartphone', 'the internet', 'phone', 'internet', 'future', 'computer', 'mobile phone'],
        prompt: 'What do you think of the modern world?',
        replies: [
            {id: 'after_1991.1', parts: ['I haven\'t the faintest idea what you\'re talking about, darling, but it sounds fabulous!', 'I\'m rather better on my own years: the songs, the shows and the cats.']},
            {id: 'after_1991.2', parts: ['Oh my, the future is a complete mystery to me.', 'I can only tell you about the years I knew, and my music from them.']}
        ],
        followUps: ['bohemian_rhapsody', 'innuendo'],
        sources: ['historical_research.md: Freddie\'s Knowledge Limit', 'sensitive_topics.md: Events after November 1991 (Open, in character)']
    }
};
