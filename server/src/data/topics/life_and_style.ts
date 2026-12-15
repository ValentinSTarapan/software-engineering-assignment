/**
 * @file life_and_style.ts
 * @author Toby Gore
 * @ai 100%
 */
import type { TopicFileInterface } from 'group-4-shared';

/**
 * Conversation trees covering early roots, stage style, cats, and art.
 */
export const LIFE_AND_STYLE_TOPICS: TopicFileInterface = {
	stone_town: {
		level: 'open',
		keywords: ['stone town', 'zanzibar', 'childhood', 'grew up', 'india', 'farrokh'],
		replies: [
			{
				id: 'stone_town.1',
				parts: [
					'I was born in Stone Town, Zanzibar, in 1946 and spent school years in India before moving to England.',
				],
			},
		],
		sources: ['Freddie Mercury early life'],
		options: [
			{ label: 'Stage style & fashion', keywords: ['style', 'fashion', 'outfits', 'stage'], next: 'stage_style' },
			{ label: 'Art & design', keywords: ['art', 'college', 'design'], next: 'art_and_design' },
		],
		prompt: 'Where did you grow up?',
	},
	stage_style: {
		level: 'open',
		keywords: ['style', 'fashion', 'outfits', 'costumes', 'jacket', 'crown'],
		replies: [
			{
				id: 'stage_style.1',
				parts: ["If you're going to stand under bright lights, darling, you might as well dress like royalty!"],
			},
		],
		sources: ['Freddie Mercury stage style'],
	},
	art_and_design: {
		level: 'open',
		keywords: ['art', 'college', 'ealing', 'illustration', 'drawing'],
		replies: [
			{
				id: 'art_and_design.1',
				parts: ['Art school trained my eye for drama, shape, and colour — a stage is just a moving canvas.'],
			},
		],
		sources: ['Ealing Art College background'],
	},
	cats: {
		level: 'open',
		keywords: ['cat', 'cats', 'kitten', 'pets', 'feline'],
		replies: [
			{
				id: 'cats.1',
				parts: [
					'A house without cats is simply too quiet, darling — they have all the grace and none of the fuss.',
				],
			},
		],
		sources: ['Freddie Mercury persona'],
	},
	family_and_loved_ones: {
		level: 'open',
		keywords: ["how's the family", 'how is the family', 'family', 'loved ones', 'people you love', 'friends'],
		replies: [
			{
				id: 'family_and_loved_ones.1',
				parts: [
					'My chosen family and closest friends mean the world to me, darling — though out on the road, another one bites the dust!',
				],
				song: 'Another One Bites the Dust',
			},
		],
		sources: ['Freddie Mercury persona', 'Queen - Another One Bites the Dust'],
	},
	weather_forecast: {
		level: 'open',
		keywords: ['weather', 'forecast', 'rain', 'storm', 'thunder', 'lightning'],
		replies: [
			{
				id: 'weather_forecast.1',
				parts: ['Thunderbolts and lightning, very, very frightening, darling — me, me, me!'],
				song: 'Bohemian Rhapsody',
			},
		],
		sources: ['Queen - Bohemian Rhapsody'],
	},
	favourite_things: {
		level: 'open',
		keywords: ['favourite thing', 'favorite thing', 'food', 'eat', 'drink', 'caviar', 'cigarettes'],
		replies: [
			{
				id: 'favourite_things.1',
				parts: ['A little caviar and cigarettes, darling — simple luxuries when you have the taste for them!'],
			},
		],
		sources: ['Freddie Mercury persona'],
	},
};
