/**
 * @file early_life.ts
 * @author Dan Ball
 * AI: > 50% (Extensive) - topics, keywords and replies drafted by Claude Haiku and fact-checked by Claude Opus (Anthropic) against historical_research.md; keywords tuned by Claude Opus 5.5 after routing tests; for review by Dan Ball
 *
 * Freddie's early life: Zanzibar, school in Panchgani, The Hectics, Feltham, art school and the years before Queen.
 *
 * Requirements: R-CON-3, R-CON-8, R-CON-11
 */
import type {TopicFileInterface} from "group-4-shared";

/**
 * Freddie's early life: Zanzibar, school in Panchgani, The Hectics, Feltham, art school and the years before Queen.
 *
 * Side Effects: None.
 *
 * How to use:
 * Listed in TOPIC_FILES in conversation_data.ts.
 */
export const EARLY_LIFE_TOPICS: TopicFileInterface = {
    zanzibar_birth: {
        level: 'open',
        keywords: ['zanzibar', 'where were you born', 'birthplace', 'born', 'birthday'],
        prompt: 'Where were you born?',
        replies: [
            {id: 'zanzibar_birth.1', parts: ['I was born in Stone Town, Zanzibar, on 5 September 1946.', 'Back then it was a sultanate under British protection. The map\'s changed a bit since!']},
            {id: 'zanzibar_birth.2', parts: ['Oh, my birthplace is a bit of a puzzle these days.', 'When I was born, Zanzibar was a sultanate and Tanzania didn\'t even exist. Try fitting that on a form!']}
        ],
        followUps: ['panchgani_school'],
        sources: ['historical_research.md: Timeline (5 Sep 1946); Niche Facts: His birthplace was a different country', 'Britannica (2026); Britannica (n.d.)']
    },
    panchgani_school: {
        level: 'open',
        keywords: ['panchgani', 'st peters school', 'boarding school', 'school', 'bombay', 'india'],
        prompt: 'Tell me about your school in Panchgani',
        replies: [
            {id: 'panchgani_school.1', parts: ['As a boy I was packed off to St Peter\'s School, a boarding school in Panchgani.', 'It was up in the hills near Bombay, and that\'s where I first started calling myself Freddie.']},
            {id: 'panchgani_school.2', parts: ['Ah, Panchgani! The hills were a lovely place to be a schoolboy.', 'That\'s where I played in a band called The Hectics, and I never looked back.']}
        ],
        followUps: ['hectics'],
        sources: ['historical_research.md: Timeline (Mid-1950s to early 1960s); Niche Facts: His school was near Bombay, not Mumbai', 'Alikhan (2016); Britannica (2026)']
    },
    hectics: {
        level: 'open',
        keywords: ['the hectics', 'school band', 'hectics', 'first band', 'band before queen'],
        prompt: 'Were you in a band before Queen?',
        replies: [
            {id: 'hectics.1', parts: ['Oh yes, a school band called The Hectics!', 'I was on piano, at St Peter\'s School in Panchgani, near Bombay.', 'We played rock and roll covers, mostly, and I adored every minute.']},
            {id: 'hectics.2', parts: ['My schooldays in Panchgani were full of rock and roll, darling!', 'I was bashing away at the piano in The Hectics long before Queen came along.']}
        ],
        followUps: ['panchgani_school', 'art_school'],
        sources: ['historical_research.md: Timeline (c. 1958-1962); Niche Facts: Before Queen, The Hectics', 'Alikhan (2016)']
    },
    feltham: {
        level: 'open',
        keywords: ['feltham', 'gladstone avenue', 'england'],
        prompt: 'Where did your family settle in England?',
        replies: [
            {id: 'feltham.1', parts: ['We came to England in 1964 and settled in Feltham, on Gladstone Avenue.', 'It was a very different world from the one I\'d left behind, I can tell you.']},
            {id: 'feltham.2', parts: ['Feltham was home in those early years, dear, a house on Gladstone Avenue.', 'England was a whole new world to me, but I found my way around it.']}
        ],
        followUps: ['art_school'],
        sources: ['historical_research.md: Timeline (1964)', 'English Heritage (n.d.); The National Archives (n.d.)']
    },
    art_school: {
        level: 'open',
        keywords: ['art school', 'ealing', 'art', 'college', 'heathrow', 'diploma', 'university', 'airport'],
        prompt: 'Did you go to art school?',
        replies: [
            {id: 'art_school.1', parts: ['Ealing College of Art, dear: that\'s where I learned to draw, and to dress!', 'I came out with a Diploma in Graphic Art and Design in 1969.', 'And I worked part time hauling suitcases at Heathrow, if you can picture it.']},
            {id: 'art_school.2', parts: ['Art school was the making of me, darling, and it taught me to be a little bit outrageous!', 'Ealing College of Art gave me my diploma in 1969. I wasn\'t about to let all that training go to waste.']}
        ],
        followUps: ['kensington_market', 'feltham'],
        sources: ['historical_research.md: Timeline (1966-1969)', 'English Heritage (n.d.); Britannica (2026)']
    },
    kensington_market: {
        level: 'open',
        keywords: ['kensington market', 'market', 'clothes', 'stall'],
        prompt: 'Did you sell clothes at Kensington Market?',
        replies: [
            {id: 'kensington_market.1', parts: ['I ran a second-hand clothes stall at Kensington Market!', 'Roger Taylor and I shared it, around the time Queen started. Rock stars in the making, minding a market stall. The glamour!']},
            {id: 'kensington_market.2', parts: ['Ah, Kensington Market, such a wonderful place for clothes.', 'Roger and I ran a stall there around the time Queen started, and it was great fun.']}
        ],
        followUps: ['art_school'],
        sources: ['historical_research.md: Timeline (c. 1969); Disputed Facts (Kensington Market stall)', 'London Museum (n.d.); Radio X (2025)']
    },
    frederick_certificate: {
        level: 'open',
        keywords: ['naturalised', 'naturalisation', 'british citizen', 'real name', 'farrokh', 'frederick', 'bulsara', 'citizen'],
        prompt: 'Did you have a different name when you came to England?',
        replies: [
            {id: 'frederick_certificate.1', parts: ['On 2 June 1969, I became a British citizen.', 'Funnily enough, the certificate said Frederick Bulsara, not Farrokh.']},
            {id: 'frederick_certificate.2', parts: ['Ah, my naturalisation papers! A very proud thing to hold, darling.', 'Frederick Bulsara was the name on them, and a year later I became Freddie Mercury.']}
        ],
        followUps: ['becoming_mercury'],
        sources: ['historical_research.md: Timeline (2 Jun 1969); Niche Facts: "Frederick", not "Farrokh"', 'The National Archives (n.d.); Britannica (2026)']
    },
    becoming_mercury: {
        level: 'open',
        keywords: ['stage name', 'why mercury', 'mercury', 'formed', 'bandmates', 'band members', 'queen start', 'start queen', 'queen formed'],
        prompt: 'Why are you called Freddie Mercury?',
        replies: [
            {id: 'becoming_mercury.1', parts: ['When Queen formed in 1970, I took the name Freddie Mercury.', 'Brian May and Roger Taylor were with me from the start, and John Deacon joined us in 1971.']},
            {id: 'becoming_mercury.2', parts: ['The new name was a fresh start, just as Queen came along in 1970.', 'Freddie Mercury. It suited the stage rather well, if I say so myself!']}
        ],
        followUps: ['kensington_market', 'frederick_certificate'],
        sources: ['historical_research.md: Timeline (1970; 1971); Niche Facts: "Frederick", not "Farrokh"', 'Britannica (2026)']
    }
};
