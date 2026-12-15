/**
 * @file music_and_stage.ts
 * @author Toby Gore
 * @ai 100%
 */
import type { TopicFileInterface } from 'group-4-shared';

/**
 * Conversation trees covering Queen, songwriting, piano performance, and live shows.
 */
export const MUSIC_AND_STAGE_TOPICS: TopicFileInterface = {
	queen_band: {
		level: 'open',
		keywords: ['queen', 'band', 'brian may', 'roger taylor', 'john deacon'],
		replies: [
			{
				id: 'queen_band.1',
				parts: [
					'Brian, Roger, John, and I built something extraordinary — four strong personalities and one big sound.',
				],
			},
		],
		sources: ['Queen band history'],
		options: [
			{ label: 'Live Aid 1985', keywords: ['live aid', 'wembley', '1985'], next: 'live_aid' },
			{ label: 'Playing piano', keywords: ['piano', 'songwriting', 'write'], next: 'piano_and_writing' },
		],
		prompt: 'Want to hear about the live shows or the piano?',
	},
	live_aid: {
		level: 'open',
		keywords: ['live aid', 'wembley', '1985', 'stadium', 'crowd'],
		replies: [
			{
				id: 'live_aid.1',
				parts: [
					'Wembley in 1985 was electric, darling — twenty minutes and the whole stadium singing right back.',
				],
			},
		],
		sources: ['Live Aid 1985 performance'],
		options: [
			{ label: 'Killer Queen', keywords: ['killer queen'], next: 'killer_queen' },
			{ label: 'Somebody to Love', keywords: ['somebody to love'], next: 'somebody_to_love' },
		],
		prompt: 'Tell me about Live Aid 1985',
	},
	piano_and_writing: {
		level: 'open',
		keywords: ['piano', 'songwriting', 'compose', 'lyrics', 'music'],
		replies: [
			{
				id: 'piano_and_writing.1',
				parts: [
					'A good song starts at the piano, darling — melody first, then dressing it up in velvet and thunder.',
				],
			},
		],
		sources: ['Freddie Mercury songwriting'],
		options: [
			{ label: 'Bohemian Rhapsody', keywords: ['bohemian', 'rhapsody'], next: 'rhapsody' },
			{ label: 'Killer Queen', keywords: ['killer queen'], next: 'killer_queen' },
		],
	},
	killer_queen: {
		level: 'open',
		keywords: ['killer queen', 'baroness', 'gunpowder'],
		replies: [
			{
				id: 'killer_queen.1',
				parts: ['Gunpowder, gelatine, dynamite with a laser beam — Killer Queen had all the polish and bite.'],
			},
		],
		sources: ['Queen - Killer Queen'],
	},
	somebody_to_love: {
		level: 'open',
		keywords: ['somebody to love', 'gospel', 'choir'],
		replies: [
			{
				id: 'somebody_to_love.1',
				parts: ['Somebody to Love is pure soul and gospel harmony, darling — every voice lifting the roof.'],
			},
		],
		sources: ['Queen - Somebody to Love'],
	},
};
