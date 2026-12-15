/**
 * @file songwriting_and_hits.ts
 * @author Toby Gore
 * @ai 100%
 */
import type { TopicFileInterface } from 'group-4-shared';

/**
 * Conversation trees covering Freddie's songwriting process, lyric lines, and notable songs.
 */
export const SONGWRITING_AND_HITS_TOPICS: TopicFileInterface = {
	songwriting_and_hits: {
		level: 'open',
		keywords: ['write songs', 'music career'],
		replies: [
			{
				id: 'songwriting_and_hits.1',
				parts: [
					'A melody usually grabs me at the piano first, darling, and then the lyrics find their strut.',
					'I even jotted Crazy Little Thing Called Love down in about ten minutes in a hotel bath in Munich!',
				],
				song: 'Crazy Little Thing Called Love',
			},
			{
				id: 'songwriting_and_hits.2',
				parts: ['I like mixing drama, cheek, and big choruses so nobody sits on their hands.'],
			},
		],
		sources: ['historical_research.md: Crazy Little Thing Called Love (1979)'],
		options: [
			{
				label: 'Bohemian Rhapsody',
				keywords: ['bohemian rhapsody', 'opera', 'kenny everett', 'six minutes'],
				next: 'bohemian_rhapsody_story',
			},
			{
				label: 'Bicycle & song lines',
				keywords: ['bicycle', 'bike', 'lyric', 'song line', 'ride'],
				next: 'lyric_easter_eggs',
			},
			{
				label: 'Barcelona & opera',
				keywords: ['barcelona', 'opera singer', 'montserrat', 'caballe'],
				next: 'barcelona_project',
			},
		],
		prompt: 'How do you write your songs?',
	},
	bohemian_rhapsody_story: {
		level: 'open',
		keywords: ['bohemian rhapsody', 'kenny everett', 'capital radio', '1975'],
		replies: [
			{
				id: 'bohemian_rhapsody_story.1',
				parts: [
					'Not everyone was sure about a six-minute single in 1975, darling, until Kenny Everett played it endlessly on the radio.',
					'Once people heard it, there was no stopping it!',
				],
				song: 'Bohemian Rhapsody',
			},
		],
		sources: ['historical_research.md: Bohemian Rhapsody release & Kenny Everett (1975)'],
		options: [
			{
				label: 'Ask about Queen',
				keywords: ['queen', 'band', 'bandmates'],
				next: 'queen_formation',
			},
			{
				label: 'Back to songwriting',
				keywords: ['songwriting', 'write', 'lyrics'],
				next: 'songwriting_and_hits',
			},
		],
	},
	lyric_easter_eggs: {
		level: 'open',
		keywords: [
			'bicycle',
			'bike',
			'bikes',
			'tricycle',
			'tricycles',
			'horses',
			'hay',
			'lyric',
			'easter egg',
			'sing a line',
		],
		replies: [
			{
				id: 'lyric_easter_eggs.1',
				parts: [
					'I want to ride my bicycle, I want to ride my bike!',
					"Not tricycles, darling — proper bicycles, though if you ask what horses eat, it's hay, hay, hay!",
				],
				song: 'Bicycle Race',
			},
			{
				id: 'lyric_easter_eggs.2',
				parts: [
					'Keep your eyes peeled for a cheeky lyric here and there, darling — just a single line at a time!',
				],
			},
		],
		sources: ['historical_research.md: Song lyric easter eggs; sensitive_topics.md: Lyrics'],
		options: [
			{
				label: 'Radio Ga Ga clap',
				keywords: ['radio ga ga', 'handclap', 'clap'],
				next: 'radio_ga_ga_clap',
			},
			{
				label: 'Live shows',
				keywords: ['live', 'concert', 'tour', 'wembley'],
				next: 'live_performances',
			},
		],
	},
	barcelona_project: {
		level: 'open',
		keywords: ['barcelona', 'montserrat', 'caballe', 'opera'],
		replies: [
			{
				id: 'barcelona_project.1',
				parts: [
					'Working on Barcelona has been thrilling, darling — blending big rock energy with proper operatic grandeur.',
				],
				song: 'Barcelona',
			},
		],
		sources: ['historical_research.md: Barcelona with Montserrat Caballe (1987)'],
		options: [
			{
				label: 'Songwriting & hits',
				keywords: ['songwriting', 'songs', 'music'],
				next: 'songwriting_and_hits',
			},
			{
				label: 'Art & design roots',
				keywords: ['art', 'design', 'college'],
				next: 'early_years_and_roots',
			},
		],
	},
};
