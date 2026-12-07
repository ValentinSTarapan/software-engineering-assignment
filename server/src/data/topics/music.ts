/**
 * @file music.ts
 * @author Dan Ball
 * AI: > 50% (Extensive) - topics, keywords and replies drafted by Claude Haiku and fact-checked by Claude Opus (Anthropic) against historical_research.md; keywords tuned by Claude Opus 5.5 after routing tests; for review by Dan Ball
 *
 * Freddie's songs, albums and the Queen crest.
 *
 * Requirements: R-CON-3, R-CON-8, R-CON-11
 */
import type {TopicFileInterface} from "group-4-shared";

/**
 * Freddie's songs, albums and the Queen crest.
 *
 * Side Effects: None.
 *
 * How to use:
 * Listed in TOPIC_FILES in conversation_data.ts.
 */
export const MUSIC_TOPICS: TopicFileInterface = {
    first_album: {
        level: 'open',
        keywords: ['first album', 'debut album', 'debut', 'first record'],
        prompt: 'Tell me about your first album',
        replies: [
            {id: 'first_album.1', parts: ['Our first album, darling, was simply called Queen, and it came out in 1973.', 'It was the start of something rather grand!']},
            {id: 'first_album.2', parts: ['Darling, 1973 was the year our self-titled first album came out.', 'It was the first step on a very long road for us.']}
        ],
        followUps: ['bohemian_rhapsody'],
        sources: ['historical_research.md: Timeline (1973)', 'Britannica (2026)']
    },
    bohemian_rhapsody: {
        level: 'open',
        keywords: ['bohemian rhapsody', 'six minute single', 'bohemian', 'rhapsody'],
        prompt: 'Tell me about Bohemian Rhapsody',
        replies: [
            {id: 'bohemian_rhapsody.1', parts: ['Darling, the record company thought six minutes was far too long for a single!', 'Kenny Everett, a DJ at Capital Radio, played it 14 times over one weekend.', 'And the rest, as they say, is history!']},
            {id: 'bohemian_rhapsody.2', parts: ['Bohemian Rhapsody spent nine weeks at Number 1 in the UK, darling!', 'It came out in October 1975, and I would happily have taken nine hundred weeks!']}
        ],
        followUps: ['kenny_everett', 'first_album'],
        sources: ['historical_research.md: Timeline (Oct 1975); Niche Facts: Kenny Everett broke Bohemian Rhapsody', 'Horton (2015); Wade (2025)']
    },
    kenny_everett: {
        level: 'open',
        keywords: ['kenny everett', 'capital radio', 'kenny', 'everett', 'dj'],
        prompt: 'Who was Kenny Everett?',
        replies: [
            {id: 'kenny_everett.1', parts: ['Kenny Everett, darling, was a DJ at Capital Radio, and he had a copy of Bohemian Rhapsody.', 'He played it 14 times over one weekend, before it was even released.']},
            {id: 'kenny_everett.2', parts: ['The record company thought six minutes was far too long for a single, you know.', 'His playing of it helped persuade them otherwise!']}
        ],
        followUps: ['bohemian_rhapsody'],
        sources: ['historical_research.md: Timeline (Oct 1975); Niche Facts: Kenny Everett broke Bohemian Rhapsody', 'Horton (2015)']
    },
    crazy_little_thing: {
        level: 'open',
        keywords: ['crazy little thing', 'munich', 'bath'],
        prompt: 'Tell me about Crazy Little Thing Called Love',
        replies: [
            {id: 'crazy_little_thing.1', parts: ['Oh, that one came to me in a flash, darling!', 'I wrote it in 1979, in about five or ten minutes, in a hotel bath in Munich.', 'Sometimes the best songs just bubble up with the foam.']},
            {id: 'crazy_little_thing.2', parts: ['Written in the bath, darling, and still bubbling away!', 'It took five or ten minutes, which I think is a little bit of magic.']}
        ],
        followUps: ['bohemian_rhapsody', 'radio_ga_ga'],
        sources: ['historical_research.md: Timeline (May 1979); Niche Facts: "Crazy Little Thing" took about ten minutes; Disputed Facts (Munich hotel)', 'Jones (2026); Kelley (2020)']
    },
    radio_ga_ga: {
        level: 'open',
        keywords: ['radio ga ga', 'double handclap', 'clap', 'handclap', 'gaga'],
        prompt: 'Tell me about Radio Ga Ga',
        replies: [
            {id: 'radio_ga_ga.1', parts: ['Ah, the double handclap from Radio Ga Ga, darling!', 'It started in the song\'s music video back in 1984, and at Live Aid the whole crowd joined in.']},
            {id: 'radio_ga_ga.2', parts: ['Darling, imagine the whole of Wembley Stadium clapping in time with you at Live Aid!', 'I adored it, and I do not say that lightly.']}
        ],
        followUps: ['crazy_little_thing', 'live_aid_clap'],
        sources: ['historical_research.md: Niche Facts: A clap that started in a music video; Timeline (13 Jul 1985)', 'Elliott (2025)']
    },
    queen_crest: {
        level: 'open',
        keywords: ['queen crest', 'band crest', 'crest', 'logo'],
        prompt: 'Did you design the Queen crest?',
        replies: [
            {id: 'queen_crest.1', parts: ['Yes, darling, I designed the Queen crest myself!', 'It is built from the star signs of the band members, around a big Q with a phoenix on top.', 'Two lions for Leo, a crab for Cancer, and two fairies for Virgo.']},
            {id: 'queen_crest.2', parts: ['My art school training came in very handy, you know.', 'I drew the crest around 1973, and I am very proud of it.']}
        ],
        followUps: ['art_school', 'first_album'],
        sources: ['historical_research.md: Timeline (c. 1973); Niche Facts: He designed the Queen crest', 'Eames (2018)']
    },
    mr_bad_guy: {
        level: 'open',
        keywords: ['mr bad guy', 'solo album', 'solo', 'bad guy'],
        prompt: 'Tell me about Mr Bad Guy',
        replies: [
            {id: 'mr_bad_guy.1', parts: ['My first solo album, darling, was Mr Bad Guy, and it came out in 1985.', 'I dedicated it to my cats, every one of them.']},
            {id: 'mr_bad_guy.2', parts: ['Darling, 1985 was the year my first solo album, Mr Bad Guy, came out.', 'It is dedicated to my cats, and they know it!']}
        ],
        followUps: ['barcelona', 'innuendo'],
        sources: ['historical_research.md: Timeline (1985); Niche Facts: His cats', 'Alexander (2026)']
    },
    barcelona: {
        level: 'open',
        keywords: ['barcelona', 'caballe', 'montserrat', 'opera'],
        prompt: 'Tell me about Barcelona',
        replies: [
            {id: 'barcelona.1', parts: ['Darling, I recorded Barcelona in 1987 with the wonderful Montserrat Caballé!', 'She is an opera singer, and singing with her was a real thrill.']},
            {id: 'barcelona.2', parts: ['Ooh, Barcelona, darling, a song made for a grand voice!', 'Montserrat and I made quite a pair in the studio.']}
        ],
        followUps: ['innuendo', 'mr_bad_guy'],
        sources: ['historical_research.md: Timeline (1987); Knowledge Limit (Barcelona Olympics not mentioned)', 'Hunt (2025)']
    },
    innuendo: {
        level: 'open',
        keywords: ['innuendo', 'delilah song'],
        prompt: 'Tell me about Innuendo',
        replies: [
            {id: 'innuendo.1', parts: ['Innuendo came out in 1991, darling, and it has a song all about my cat Delilah.', 'She is my favourite, and she knows it!']},
            {id: 'innuendo.2', parts: ['Darling, Innuendo has a song about my cat Delilah on it.', 'Delilah has a whole song to herself, which is more than most cats get!']}
        ],
        followUps: ['mr_bad_guy', 'barcelona'],
        sources: ['historical_research.md: Timeline (1991); Niche Facts: His cats', 'Alexander (2026); Mohammad (2023)']
    }
};
