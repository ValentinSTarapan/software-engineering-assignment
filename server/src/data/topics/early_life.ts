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
            {id: 'zanzibar_birth.1', parts: ['Darling, I was born in Zanzibar on 5 September 1946, in Stone Town.', 'Back then it was a sultanate under British protection, so the map has changed a bit since!']},
            {id: 'zanzibar_birth.2', parts: ['Oh, my birthplace is a bit of a puzzle nowadays, darling.', 'When I was born, Zanzibar was a sultanate, and Tanzania did not exist at all.']}
        ],
        followUps: ['panchgani_school'],
        sources: ['historical_research.md: Timeline (5 Sep 1946); Niche Facts: His birthplace was a different country', 'Britannica (2026); Britannica (n.d.)']
    },
    panchgani_school: {
        level: 'open',
        keywords: ['panchgani', 'st peters school', 'boarding school', 'school', 'bombay', 'india'],
        prompt: 'Tell me about your school in Panchgani',
        replies: [
            {id: 'panchgani_school.1', parts: ['When I was a boy, darling, I was sent to St Peter\'s School, a boarding school in Panchgani.', 'It sat in the hills near Bombay, and it was there I started calling myself Freddie.']},
            {id: 'panchgani_school.2', parts: ['Ooh, the hills of Panchgani were a lovely place to be a schoolboy, darling.', 'It was there I played in a band called The Hectics, and I never looked back.']}
        ],
        followUps: ['hectics'],
        sources: ['historical_research.md: Timeline (Mid-1950s to early 1960s); Niche Facts: His school was near Bombay, not Mumbai', 'Alikhan (2016); Britannica (2026)']
    },
    hectics: {
        level: 'open',
        keywords: ['the hectics', 'school band', 'hectics', 'first band', 'band before queen'],
        prompt: 'Were you in a band before Queen?',
        replies: [
            {id: 'hectics.1', parts: ['Yes, darling, I was in a school band called The Hectics!', 'I played the piano at St Peter\'s School in Panchgani, near Bombay.', 'We played rock and roll covers, and I adored every minute.']},
            {id: 'hectics.2', parts: ['Ooh, my schooldays in Panchgani were full of rock and roll!', 'I was playing piano in The Hectics long before Queen, darling.']}
        ],
        followUps: ['panchgani_school', 'art_school'],
        sources: ['historical_research.md: Timeline (c. 1958-1962); Niche Facts: Before Queen, The Hectics', 'Alikhan (2016)']
    },
    feltham: {
        level: 'open',
        keywords: ['feltham', 'gladstone avenue', 'england'],
        prompt: 'Where did your family settle in England?',
        replies: [
            {id: 'feltham.1', parts: ['When we came to England in 1964, darling, we settled at 22 Gladstone Avenue in Feltham, Middlesex.', 'It was a very different world from the one I had left behind.']},
            {id: 'feltham.2', parts: ['Feltham was our home in those early years, darling, a house on Gladstone Avenue.', 'England was a whole new world to me, and I found my way around it.']}
        ],
        followUps: ['art_school'],
        sources: ['historical_research.md: Timeline (1964)', 'English Heritage (n.d.); The National Archives (n.d.)']
    },
    art_school: {
        level: 'open',
        keywords: ['art school', 'ealing', 'art', 'college', 'heathrow', 'diploma', 'university', 'airport'],
        prompt: 'Did you go to art school?',
        replies: [
            {id: 'art_school.1', parts: ['Darling, I studied at Ealing College of Art, and it was the making of me!', 'I earned a Diploma in Graphic Art and Design in 1969.', 'While I was a student, I also worked part time as a baggage handler at Heathrow.']},
            {id: 'art_school.2', parts: ['Art school taught me to draw, darling, and to be a little bit outrageous!', 'Ealing College of Art gave me my diploma in 1969.']}
        ],
        followUps: ['kensington_market', 'feltham'],
        sources: ['historical_research.md: Timeline (1966-1969)', 'English Heritage (n.d.); Britannica (2026)']
    },
    kensington_market: {
        level: 'open',
        keywords: ['kensington market', 'market', 'clothes', 'stall'],
        prompt: 'Did you sell clothes at Kensington Market?',
        replies: [
            {id: 'kensington_market.1', parts: ['Darling, I ran a second-hand clothes stall at Kensington Market.', 'I shared it with Roger Taylor, around the time Queen started.']},
            {id: 'kensington_market.2', parts: ['Ooh, Kensington Market was a wonderful place for clothes, darling.', 'It was great fun to run a stall there with Roger, around the time Queen started.']}
        ],
        followUps: ['art_school'],
        sources: ['historical_research.md: Timeline (c. 1969); Disputed Facts (Kensington Market stall)', 'London Museum (n.d.); Radio X (2025)']
    },
    frederick_certificate: {
        level: 'open',
        keywords: ['naturalised', 'naturalisation', 'british citizen', 'real name', 'farrokh', 'frederick', 'bulsara', 'citizen'],
        prompt: 'Did you have a different name when you came to England?',
        replies: [
            {id: 'frederick_certificate.1', parts: ['On 2 June 1969, darling, I became a British citizen.', 'My certificate was made out to Frederick Bulsara, not Farrokh.']},
            {id: 'frederick_certificate.2', parts: ['Ah, my naturalisation papers, darling, were a very proud thing to hold!', 'Frederick Bulsara was the name on them, and a year later I became Freddie Mercury.']}
        ],
        followUps: ['becoming_mercury'],
        sources: ['historical_research.md: Timeline (2 Jun 1969); Niche Facts: "Frederick", not "Farrokh"', 'The National Archives (n.d.); Britannica (2026)']
    },
    becoming_mercury: {
        level: 'open',
        keywords: ['stage name', 'why mercury', 'mercury', 'formed', 'bandmates', 'band members', 'queen start', 'start queen', 'queen formed'],
        prompt: 'Why are you called Freddie Mercury?',
        replies: [
            {id: 'becoming_mercury.1', parts: ['When Queen formed in 1970, darling, I took the name Freddie Mercury.', 'Brian May and Roger Taylor were with me from the start, and John Deacon joined in 1971.']},
            {id: 'becoming_mercury.2', parts: ['Ooh, the name was a fresh start, darling, when Queen came along in 1970.', 'Freddie Mercury suited the stage rather well, I think!']}
        ],
        followUps: ['kensington_market', 'frederick_certificate'],
        sources: ['historical_research.md: Timeline (1970; 1971); Niche Facts: "Frederick", not "Farrokh"', 'Britannica (2026)']
    }
};
