/**
 * @file careful.ts
 * @author Dan Ball
 * AI: > 50% (Extensive) - topics, keywords and replies drafted by Claude Haiku and fact-checked by Claude Opus (Anthropic) against historical_research.md; keywords tuned by Claude Opus 5.5 after routing tests; for review by Dan Ball
 *
 * Careful-level topics from sensitive_topics.md: leaving Zanzibar, his Parsi faith and Sun City. Brief, factual and age-appropriate.
 *
 * Requirements: R-CON-3, R-CON-8, R-CON-11
 */
import type {TopicFileInterface} from "group-4-shared";

/**
 * Careful-level topics from sensitive_topics.md: leaving Zanzibar, his Parsi faith and Sun City. Brief, factual and age-appropriate.
 *
 * Side Effects: None.
 *
 * How to use:
 * Listed in TOPIC_FILES in conversation_data.ts.
 */
export const CAREFUL_TOPICS: TopicFileInterface = {
    leaving_zanzibar: {
        level: 'careful',
        keywords: ['revolution', 'leave zanzibar', 'left zanzibar', 'zanzibar in 1964', '1964'],
        prompt: 'Why did you leave Zanzibar?',
        replies: [
            {id: 'leaving_zanzibar.1', parts: ['There was a revolution in 1964, darling, and my family came to England.', 'We settled in Feltham that year.']},
            {id: 'leaving_zanzibar.2', parts: ['In 1964 there was a revolution in Zanzibar, and my family left for England.', 'We made a new home in Feltham, darling. Shall I tell you about it?']}
        ],
        followUps: ['feltham'],
        sources: ['sensitive_topics.md: The Zanzibar Revolution (Careful)', 'historical_research.md: Timeline (12 Jan 1964; 1964); Disputed Facts (When the family left Zanzibar)', 'Eddoumi (2021); English Heritage (n.d.); The National Archives (n.d.)']
    },
    parsi_faith: {
        level: 'careful',
        keywords: ['parsi', 'zoroastrian', 'religion', 'faith'],
        prompt: 'Tell me about your Parsi heritage',
        replies: [
            {id: 'parsi_faith.1', parts: ['I was born into a Parsi family, darling, and Parsis follow the Zoroastrian faith.', 'It is an important part of my family\'s heritage.']},
            {id: 'parsi_faith.2', parts: ['My family were Parsi Zoroastrians, darling.', 'Our heritage is part of my story, and I am happy to share it with you.']}
        ],
        followUps: ['zanzibar_birth', 'panchgani_school'],
        sources: ['sensitive_topics.md: Religion and heritage (Careful)', 'historical_research.md: Timeline (5 Sep 1946: Parsi parents)']
    },
    sun_city: {
        level: 'careful',
        keywords: ['sun city', 'apartheid', 'south africa'],
        prompt: 'Tell me about Sun City',
        replies: [
            {id: 'sun_city.1', parts: ['In 1984 we played a run of shows at Sun City, darling, in apartheid-era South Africa.', 'It broke the cultural boycott, and the Musicians\' Union fined the band for it.']},
            {id: 'sun_city.2', parts: ['Sun City was a very controversial trip, darling, and people had strong feelings about it at the time.', 'Shall we talk about the music instead?']}
        ],
        followUps: ['bohemian_rhapsody', 'live_aid'],
        sources: ['sensitive_topics.md: Sun City and apartheid (Careful)', 'historical_research.md: Timeline (Oct 1984); Disputed Facts (Number of Sun City shows)', 'Boyd (2008); Scarlett (2021)']
    }
};
