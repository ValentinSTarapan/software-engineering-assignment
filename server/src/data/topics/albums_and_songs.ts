/**
 * @file albums_and_songs.ts
 * @author Dan Ball
 * AI: > 50% (Extensive) - topics, keywords and replies drafted by Claude Haiku and fact-checked by Claude Opus (Anthropic) against historical_research.md; moved onto the current data files and follow-ups repointed by Claude Opus 5.5; for review by Dan Ball
 *
 * Albums and songs not covered elsewhere: the first Queen album, Crazy Little Thing Called Love,
 * Mr Bad Guy and Innuendo.
 *
 * Requirements: R-CON-3, R-CON-8, R-CON-11
 */
import type { TopicFileInterface } from 'group-4-shared';

/**
 * Albums and songs not covered by songwriting_and_hits.ts or music_and_stage.ts.
 *
 * Side Effects: None.
 *
 * How to use:
 * Listed in TOPIC_FILES in conversation_data.ts.
 */
export const ALBUMS_AND_SONGS_TOPICS: TopicFileInterface = {
	first_album: {
		level: 'open',
		keywords: ['first album', 'debut album', 'debut', 'first record'],
		prompt: 'Tell me about your first album',
		replies: [
			{id: 'first_album.1', parts: ['Our very first album was simply called Queen, and out it came in 1973.', 'Not the most imaginative title, perhaps, but it was the start of something rather grand!']},
			{id: 'first_album.2', parts: ['1973, darling! That\'s the year our self-titled first album came out.', 'It was the first step on a very long road, and what a road it turned out to be.']}
		],
		followUps: ['songwriting_and_hits', 'mr_bad_guy'],
		sources: ['historical_research.md: Timeline (1973)', 'Britannica (2026)']
	},
	crazy_little_thing: {
		level: 'open',
		keywords: ['crazy little thing', 'munich', 'bath'],
		prompt: 'Tell me about Crazy Little Thing Called Love',
		replies: [
			{id: 'crazy_little_thing.1', parts: ['Oh, that one came to me in a flash!', 'I wrote it in 1979, in a hotel bath in Munich, in about five or ten minutes.', 'Sometimes the best songs just bubble up with the foam.']},
			{id: 'crazy_little_thing.2', parts: ['Written in the bath, and still bubbling away!', 'Five or ten minutes, that\'s all it took. Not every song is so obliging, I can tell you.']}
		],
		followUps: ['songwriting_and_hits', 'first_album'],
		sources: ['historical_research.md: Timeline (May 1979); Niche Facts: "Crazy Little Thing" took about ten minutes; Disputed Facts (Munich hotel)', 'Jones (2026); Kelley (2020)']
	},
	mr_bad_guy: {
		level: 'open',
		keywords: ['mr bad guy', 'solo album', 'solo', 'bad guy'],
		prompt: 'Tell me about Mr Bad Guy',
		replies: [
			{id: 'mr_bad_guy.1', parts: ['My first solo album was Mr Bad Guy, and out it came in 1985.', 'I dedicated it to my cats, every one of them. They\'d have sulked otherwise.']},
			{id: 'mr_bad_guy.2', parts: ['1985 was the year my first solo album, Mr Bad Guy, came out, my dear.', 'It\'s dedicated to my cats, and believe me, they know it!']}
		],
		followUps: ['innuendo', 'first_album'],
		sources: ['historical_research.md: Timeline (1985); Niche Facts: His cats', 'Alexander (2026)']
	},
	innuendo: {
		level: 'open',
		keywords: ['innuendo', 'delilah song'],
		prompt: 'Tell me about Innuendo',
		replies: [
			{id: 'innuendo.1', parts: ['Innuendo came out in 1991, and it\'s got a song all about my cat Delilah.', 'She\'s my favourite, and she knows it!']},
			{id: 'innuendo.2', parts: ['Innuendo has a song about my cat Delilah on it, darling.', 'A whole song to herself, which is more than most cats get! She\'s been insufferable about it ever since.']}
		],
		followUps: ['mr_bad_guy', 'first_album'],
		sources: ['historical_research.md: Timeline (1991); Niche Facts: His cats', 'Alexander (2026); Mohammad (2023)']
	}
};
