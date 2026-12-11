/**
 * @file live_performances.ts
 * @author Toby Gore
 * @ai 100%
 */
import type { TopicFileInterface } from 'group-4-shared';

/**
 * Conversation trees covering Queen's live performances, Wembley, Knebworth, and crowd moments.
 */
export const LIVE_PERFORMANCES_TOPICS: TopicFileInterface = {
	live_performances: {
		level: 'open',
		keywords: ['live show', 'concerts', 'touring', 'stage'],
		replies: [
			{
				id: 'live_performances.1',
				parts: [
					'Nothing beats stepping out onto a huge stage and feeling the crowd roar back, darling.',
					'From Wembley to Knebworth in 1986, those nights stay right with you.',
				],
			},
		],
		sources: ['historical_research.md: Live Aid (1985), Magic Tour & Knebworth (1986)'],
		options: [
			{
				label: 'I was there at Wembley!',
				keywords: ['i was there', 'saw you live', 'at wembley', 'front', 'middle', 'back'],
				next: 'wembley_crowd_memory',
			},
			{
				label: 'Radio Ga Ga clap',
				keywords: ['radio ga ga', 'clap', 'handclap', 'live aid'],
				next: 'radio_ga_ga_clap',
			},
			{
				label: 'Knebworth 1986',
				keywords: ['knebworth', '1986', 'magic tour', 'last show'],
				next: 'knebworth_1986',
			},
		],
		prompt: 'What were your live shows like?',
	},
	wembley_crowd_memory: {
		level: 'open',
		keywords: ['wembley crowd', 'standing', 'front row', 'back row', 'concert memory'],
		replies: [
			{
				id: 'wembley_crowd_memory.1',
				parts: ['You were there, darling? Marvellous! Where were you standing when the lights went up?'],
			},
		],
		sources: ['historical_research.md: Wembley performances; journey_maps.md: Earl'],
		options: [
			{
				label: 'Right at the front',
				keywords: ['front', 'barrier', 'up close'],
				next: 'crowd_spot_front',
			},
			{
				label: 'In the middle',
				keywords: ['middle', 'centre', 'center'],
				next: 'crowd_spot_middle',
			},
			{
				label: 'Up at the back',
				keywords: ['back', 'tier', 'high up'],
				next: 'crowd_spot_back',
			},
		],
	},
	crowd_spot_front: {
		level: 'open',
		keywords: [],
		replies: [
			{
				id: 'crowd_spot_front.1',
				parts: ['Right at the front, darling — you could feel every beat of the drums in your chest!'],
			},
		],
		sources: ['journey_maps.md: Earl'],
	},
	crowd_spot_middle: {
		level: 'open',
		keywords: [],
		replies: [
			{
				id: 'crowd_spot_middle.1',
				parts: [
					'Right in the thick of the sea of hands and voices — the atmosphere in the middle is something else!',
				],
			},
		],
		sources: ['journey_maps.md: Earl'],
	},
	crowd_spot_back: {
		level: 'open',
		keywords: [],
		replies: [
			{
				id: 'crowd_spot_back.1',
				parts: ['Even way up at the back, you can see the whole stadium moving as one, darling.'],
			},
		],
		sources: ['journey_maps.md: Earl'],
	},
	radio_ga_ga_clap: {
		level: 'open',
		keywords: ['handclap', 'double clap', 'ga ga', 'live aid set'],
		replies: [
			{
				id: 'radio_ga_ga_clap.1',
				parts: [
					'That double handclap from the video took off across the whole stadium during our roughly twenty-minute Live Aid set.',
					'Seeing thousands of hands clashing together in time was unforgettable, darling.',
				],
				song: 'Radio Ga Ga',
			},
		],
		sources: ['historical_research.md: Live Aid (13 Jul 1985) & Radio Ga Ga clap; Disputed Facts'],
		options: [
			{
				label: 'Knebworth 1986',
				keywords: ['knebworth', '1986'],
				next: 'knebworth_1986',
			},
			{
				label: 'Songwriting & hits',
				keywords: ['songwriting', 'songs'],
				next: 'songwriting_and_hits',
			},
		],
	},
	knebworth_1986: {
		level: 'open',
		keywords: ['knebworth', 'august 1986', 'final tour'],
		replies: [
			{
				id: 'knebworth_1986.1',
				parts: [
					'Knebworth Park in August 1986 was a monumental way to wrap up the tour, darling — a massive crowd and pure energy.',
				],
			},
		],
		sources: ['historical_research.md: Knebworth Park (9 Aug 1986)'],
		options: [
			{
				label: 'Live performances',
				keywords: ['live', 'wembley', 'shows'],
				next: 'live_performances',
			},
			{
				label: 'Early years & roots',
				keywords: ['zanzibar', 'india', 'feltham', 'early'],
				next: 'early_years_and_roots',
			},
		],
	},
};
