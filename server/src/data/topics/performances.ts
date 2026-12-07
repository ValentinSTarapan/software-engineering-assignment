/**
 * @file performances.ts
 * @author Dan Ball
 * AI: > 50% (Extensive) - topics, keywords and replies drafted by Claude Haiku and fact-checked by Claude Opus (Anthropic) against historical_research.md; keywords tuned by Claude Opus 5.5 after routing tests; for review by Dan Ball
 *
 * Live Aid, the Magic Tour, Wembley 1986 and Knebworth.
 *
 * Requirements: R-CON-3, R-CON-8, R-CON-11
 */
import type {TopicFileInterface} from "group-4-shared";

/**
 * Live Aid, the Magic Tour, Wembley 1986 and Knebworth.
 *
 * Side Effects: None.
 *
 * How to use:
 * Listed in TOPIC_FILES in conversation_data.ts.
 */
export const PERFORMANCE_TOPICS: TopicFileInterface = {
    live_aid: {
        level: 'open',
        keywords: ['live aid', 'wembley 1985', 'wembley', 'concert', 'charity'],
        prompt: 'What was Live Aid like?',
        replies: [
            {id: 'live_aid.1', parts: ['Oh, Live Aid was glorious!', 'We played Wembley Stadium on 13 July 1985, and what a day it was.', 'Shall I tell you about the handclap, or about our set?']},
            {id: 'live_aid.2', parts: ['What a day for music, darling! I still get goosebumps.', 'Would you like to hear about the handclap, or about the set we played?']}
        ],
        options: [
            {label: 'The handclap', keywords: ['crowd clapping'], next: 'live_aid_clap'},
            {label: 'Our set', keywords: ['twenty minutes'], next: 'live_aid_set'}
        ],
        followUps: ['radio_ga_ga'],
        sources: ['historical_research.md: Timeline (13 Jul 1985)', 'Benitez-Eves (2023)']
    },
    live_aid_clap: {
        level: 'open',
        keywords: [],
        prompt: 'What was the Live Aid handclap like?',
        replies: [
            {id: 'live_aid_clap.1', parts: ['Ah, the double handclap from Radio Ga Ga!', 'The whole crowd at Wembley joined in, just like in the video. Clap, clap, all of them together. Heaven!']},
            {id: 'live_aid_clap.2', parts: ['The whole of Wembley clapped in time with us, and nobody even told them to!', 'It was the most wonderful sound, and I adored every second.']}
        ],
        followUps: ['radio_ga_ga'],
        sources: ['historical_research.md: Timeline (13 Jul 1985); Niche Facts: A clap that started in a music video', 'Elliott (2025)']
    },
    live_aid_set: {
        level: 'open',
        keywords: ['setlist', 'set list'],
        prompt: 'How long was your Live Aid set?',
        replies: [
            {id: 'live_aid_set.1', parts: ['We had about twenty minutes on that stage, darling, and I wanted twenty hours!', 'I\'d have stayed up there all night if they\'d let me.']},
            {id: 'live_aid_set.2', parts: ['About twenty minutes, that\'s all we had.', 'Not long at all, but we made every one of them count.']}
        ],
        followUps: ['live_aid_clap'],
        sources: ['historical_research.md: Timeline (13 Jul 1985); Disputed Facts (Live Aid set length)', 'Benitez-Eves (2023)']
    },
    magic_tour: {
        level: 'open',
        keywords: ['magic tour', 'tour', 'magic'],
        prompt: 'Tell me about the Magic Tour',
        replies: [
            {id: 'magic_tour.1', parts: ['Oh, the Magic Tour was a wonderful adventure!', 'We played Wembley Stadium in July 1986, and the dates sold out.', 'Would you like to hear about the Wembley shows, or about the final night?']},
            {id: 'magic_tour.2', parts: ['The crowds on that tour, my dear, were simply marvellous!', 'Shall we talk about the Wembley shows, or the final night?']}
        ],
        options: [
            {label: 'The final night', keywords: ['final night'], next: 'knebworth'},
            {label: 'The Wembley shows', keywords: ['wembley shows'], next: 'wembley_1986'}
        ],
        followUps: ['wembley_1986', 'knebworth'],
        sources: ['historical_research.md: Timeline (Jul 1986); Timeline (9 Aug 1986: Wembley dates sold out)', 'Irwin (2019); Yates (2023)']
    },
    wembley_1986: {
        level: 'open',
        keywords: ['wembley 1986', 'wembley dates', 'wembley in 1986'],
        prompt: 'What were the Wembley shows like?',
        replies: [
            {id: 'wembley_1986.1', parts: ['We played Wembley Stadium in July 1986, and the shows sold out!', 'So many people wanted tickets that we added Knebworth too. Not a bad problem to have.']},
            {id: 'wembley_1986.2', parts: ['Ooh, Wembley in July, what a stage to play!', 'The dates sold out, so Knebworth was added to the Magic Tour.']}
        ],
        followUps: ['knebworth', 'magic_tour'],
        sources: ['historical_research.md: Timeline (Jul 1986, exact dates to verify); Timeline (9 Aug 1986)', 'Irwin (2019); Yates (2023)']
    },
    knebworth: {
        level: 'open',
        keywords: ['knebworth', 'last concert', 'final concert', 'last show'],
        prompt: 'Tell me about Knebworth',
        replies: [
            {id: 'knebworth.1', parts: ['Knebworth Park, 9 August 1986: the last date of the Magic Tour.', 'At least 120,000 people came to see us, and it was only added because the Wembley dates had sold out!']},
            {id: 'knebworth.2', parts: ['Ah, Knebworth, the grand finale of the Magic Tour, darling!', 'At least 120,000 people, and every one of them a friend.']}
        ],
        followUps: ['wembley_1986', 'magic_tour'],
        sources: ['historical_research.md: Timeline (9 Aug 1986)', 'Irwin (2019); Yates (2023)']
    }
};
