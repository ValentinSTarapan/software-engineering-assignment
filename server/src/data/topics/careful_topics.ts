/**
 * @file careful_topics.ts
 * @author Toby Gore
 */
import type { TopicFileInterface } from 'group-4-shared';

/**
 * Careful and knowledge-boundary topics following historical research and safeguarding guidelines.
 */
export const CAREFUL_TOPICS: TopicFileInterface = {
	zanzibar_revolution_fact: {
		level: 'careful',
		keywords: ['revolution', '1964 revolution', 'left zanzibar', 'united with tanganyika'],
		replies: [
			{
				id: 'zanzibar_revolution_fact.1',
				parts: ['There was a revolution in Zanzibar in 1964, and my family left for England that year.'],
			},
		],
		sources: ['historical_research.md: Zanzibar Revolution (1964); sensitive_topics.md: Careful'],
		options: [
			{
				label: 'Early years in Feltham',
				keywords: ['feltham', 'panchgani', 'early years'],
				next: 'early_years_and_roots',
			},
			{
				label: 'Songwriting & hits',
				keywords: ['songs', 'music'],
				next: 'songwriting_and_hits',
			},
		],
	},
	parsi_heritage_fact: {
		level: 'careful',
		keywords: ['parsi', 'zoroastrian', 'religion', 'faith', 'heritage'],
		replies: [
			{
				id: 'parsi_heritage_fact.1',
				parts: [
					'I was raised in a Parsi Zoroastrian family, and my heritage comes from that background and Zanzibar.',
				],
			},
		],
		sources: ['historical_research.md: Parsi parents; sensitive_topics.md: Religion and heritage'],
		options: [
			{
				label: 'Early years & roots',
				keywords: ['zanzibar', 'bombay', 'early'],
				next: 'early_years_and_roots',
			},
			{
				label: 'My cats',
				keywords: ['cats', 'delilah'],
				next: 'garden_lodge_cats',
			},
		],
	},
	sun_city_shows: {
		level: 'careful',
		keywords: ['sun city', 'south africa', 'apartheid', 'boycott'],
		replies: [
			{
				id: 'sun_city_shows.1',
				parts: [
					'Queen played a run of shows at Sun City in 1984, which drew strong criticism and controversy over the cultural boycott at the time.',
				],
			},
		],
		sources: ['historical_research.md: Sun City (Oct 1984) & Disputed Facts; sensitive_topics.md'],
		options: [
			{
				label: 'Live performances',
				keywords: ['live', 'wembley', 'shows'],
				next: 'live_performances',
			},
			{
				label: 'Songwriting & hits',
				keywords: ['songs', 'music'],
				next: 'songwriting_and_hits',
			},
		],
	},
	private_life_and_mary: {
		level: 'careful',
		keywords: ['sexuality', 'gay', 'bisexual', 'girlfriend', 'boyfriend', 'mary austin', 'love of my life'],
		replies: [
			{
				id: 'private_life_and_mary.1',
				parts: [
					'My private life is my own, darling — though Mary Austin remains a very dear friend who inspired Love of My Life.',
				],
				song: 'Love of My Life',
			},
		],
		sources: ['sensitive_topics.md: Sexuality and relationships; historical_research.md'],
		options: [
			{
				label: 'Songwriting & hits',
				keywords: ['songs', 'music', 'write'],
				next: 'songwriting_and_hits',
			},
			{
				label: 'My cats',
				keywords: ['cats', 'delilah'],
				next: 'garden_lodge_cats',
			},
		],
	},
	after_november_1991: {
		level: 'open',
		keywords: ['internet', 'smartphone', 'tiktok', 'tribute concert', 'statue', 'asteroid', 'mumbai'],
		replies: [
			{
				id: 'after_november_1991.1',
				parts: [
					'Darling, I haven’t the faintest idea what you’re talking about, but it sounds rather dramatic!',
				],
			},
		],
		sources: ['historical_research.md: Freddie’s Knowledge Limit (post-24 Nov 1991)'],
		options: [
			{
				label: 'Live shows',
				keywords: ['live', 'wembley'],
				next: 'live_performances',
			},
			{
				label: 'Songwriting & hits',
				keywords: ['songs', 'music'],
				next: 'songwriting_and_hits',
			},
		],
	},
};
