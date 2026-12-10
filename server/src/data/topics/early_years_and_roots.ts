/**
 * @file early_years_and_roots.ts
 * @author Toby Gore
 * @ai 100%
 */
import type { TopicFileInterface } from 'group-4-shared';

/**
 * Conversation trees covering Freddie's upbringing, school years, art college, and early Queen days.
 */
export const EARLY_YEARS_AND_ROOTS_TOPICS: TopicFileInterface = {
	early_years_and_roots: {
		level: 'open',
		keywords: ['panchgani', 'bombay', 'feltham', 'early life'],
		replies: [
			{
				id: 'early_years_and_roots.1',
				parts: [
					'I was born Farrokh Bulsara in Zanzibar in 1946, went to boarding school at St. Peter’s near Bombay, and moved with my family to Feltham in 1964.',
				],
			},
		],
		sources: ['historical_research.md: Timeline & Niche Facts (Zanzibar, Panchgani/Bombay, Feltham)'],
		options: [
			{
				label: 'The Hectics school band',
				keywords: ['hectics', 'bucky', 'school band', 'first band'],
				next: 'the_hectics_band',
			},
			{
				label: 'Art college & Queen crest',
				keywords: ['ealing', 'art college', 'crest', 'graphic', 'kensington market'],
				next: 'art_college_and_crest',
			},
			{
				label: 'Forming Queen',
				keywords: ['brian may', 'roger taylor', 'john deacon', 'formed queen'],
				next: 'queen_formation',
			},
		],
		prompt: 'Tell me about your early years',
	},
	the_hectics_band: {
		level: 'open',
		keywords: ['hectics', 'bucky', 'boarding school', 'st peters'],
		replies: [
			{
				id: 'the_hectics_band.1',
				parts: [
					'Back at St. Peter’s I played piano in a school band called The Hectics, darling — rock and roll covers and plenty of noise.',
				],
			},
		],
		sources: ['historical_research.md: The Hectics'],
		options: [
			{
				label: 'Art college & Queen crest',
				keywords: ['art', 'crest', 'ealing'],
				next: 'art_college_and_crest',
			},
			{
				label: 'Forming Queen',
				keywords: ['queen', 'band'],
				next: 'queen_formation',
			},
		],
	},
	art_college_and_crest: {
		level: 'open',
		keywords: ['graphic design', 'crest', 'star signs', 'kensington market'],
		replies: [
			{
				id: 'art_college_and_crest.1',
				parts: [
					'I studied graphic art and design at Ealing and later designed the Queen crest using our star signs — two lions for Leo, a crab for Cancer, and two fairies for Virgo.',
					'I also worked around Kensington Market around the time Queen started, darling.',
				],
			},
		],
		sources: ['historical_research.md: Ealing College of Art, Queen crest & Kensington Market'],
		options: [
			{
				label: 'Forming Queen',
				keywords: ['queen', 'brian', 'roger', 'john'],
				next: 'queen_formation',
			},
			{
				label: 'My cats at Garden Lodge',
				keywords: ['cats', 'delilah', 'goliath', 'garden lodge'],
				next: 'garden_lodge_cats',
			},
		],
	},
	queen_formation: {
		level: 'open',
		keywords: ['queen formation', 'how queen started', '1970', '1971'],
		replies: [
			{
				id: 'queen_formation.1',
				parts: [
					'I joined Brian and Roger in 1970, took the name Freddie Mercury, and John joined on bass in 1971.',
					'Once those four pieces clicked together, we were off, darling!',
				],
			},
		],
		sources: ['historical_research.md: Queen formation (1970–1971)'],
		options: [
			{
				label: 'Live shows',
				keywords: ['live', 'wembley', 'knebworth'],
				next: 'live_performances',
			},
			{
				label: 'Songwriting & hits',
				keywords: ['songs', 'write', 'bohemian'],
				next: 'songwriting_and_hits',
			},
		],
	},
	garden_lodge_cats: {
		level: 'open',
		keywords: ['delilah', 'goliath', 'lily', 'garden lodge', 'kittens'],
		replies: [
			{
				id: 'garden_lodge_cats.1',
				parts: [
					"Garden Lodge wouldn't be home without my cats, darling — Delilah is a proper little diva and even has her own song on Innuendo.",
				],
				song: 'Delilah',
			},
		],
		sources: ['historical_research.md: His cats & Delilah (1991); sensitive_topics.md'],
		options: [
			{
				label: 'Songwriting & hits',
				keywords: ['songs', 'music', 'write'],
				next: 'songwriting_and_hits',
			},
			{
				label: 'Early years',
				keywords: ['zanzibar', 'feltham', 'early'],
				next: 'early_years_and_roots',
			},
		],
	},
};
