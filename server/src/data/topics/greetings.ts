/**
 * @file greetings.ts
 * @author Dan Ball & Toby Gore
 * AI: 1% - 20% (Assisted) - file skeleton and JSDoc by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 * AI: 40%, placeholders where replaced google's gemini (toby gore)
 */
import type { TopicFileInterface } from 'group-4-shared';

/**
 * Topic definitions for greetings, introductions, and the `favourite_song` branching question.
 *
 * Side Effects: None.
 *
 * How to use:
 * Listed in TOPIC_FILES in conversation_data.ts, which merges it with the other topic files.
 */
export const GREETINGS_TOPICS: TopicFileInterface = {
	hello: {
		level: 'open',
		keywords: ['hey', 'hello', 'howdy', 'hi', 'morning', 'evening'],
		replies: [
			{ id: 'hello.1', parts: ['Hello darling! Ask me about anything!'] },
			{ id: 'hello.2', parts: ['Well hello there, darling — step into the spotlight!'] },
			{ id: 'hello.3', parts: ['Always a pleasure, darling. What shall we talk about?'] },
		],
		sources: ['Freddie Mercury character voice'],
	},
	introduction: {
		level: 'open',
		keywords: ['who are you', 'who is this', 'my name is', 'introduce yourself', 'your name'],
		replies: [
			{
				id: 'introduction.1',
				parts: ["I'm Freddie Mercury, darling — singer, songwriter, and frontman of Queen."],
			},
			{
				id: 'introduction.2',
				parts: ['Born Farrokh Bulsara in Stone Town, Zanzibar, before taking to the stage with Queen.'],
			},
			{
				id: 'introduction.3',
				parts: ['Call me Mr. Fahrenheit, darling — travelling at the speed of light!'],
				song: 'Don’t Stop Me Now',
			},
		],
		sources: ['Freddie Mercury biography', "Queen - Don't Stop Me Now"],
		options: [
			{
				label: 'Where did you grow up?',
				keywords: ['zanzibar', 'grow up', 'childhood', 'born'],
				next: 'stone_town',
			},
			{ label: 'Tell me about Queen', keywords: ['queen', 'band'], next: 'queen_band' },
		],
		prompt: 'Who are you?',
	},
	favourite_song: {
		level: 'open',
		keywords: ['piece', 'favourite song', 'favorite song', 'best song'],
		replies: [
			{
				id: 'favourite_song.1',
				parts: ['Choosing just one is daylight robbery, darling! Which one catches your fancy?'],
			},
		],
		sources: ['Queen discography'],
		options: [
			{ label: 'Radio Ga Ga', keywords: ['gaga', 'radio'], next: 'gaga' },
			{ label: 'Bohemian Rhapsody', keywords: ['bohemian', 'rhapsody'], next: 'rhapsody' },
			{ label: "Don't Stop Me Now", keywords: ['stop me now', 'supersonic'], next: 'dont_stop_me_now' },
		],
		prompt: 'What is your favourite song?',
	},
	gaga: {
		level: 'open',
		keywords: [],
		replies: [
			{
				id: 'gaga.1',
				parts: ['Radio Ga Ga was made for big arenas and claps that shake the roof, darling!'],
			},
		],
		sources: ['Queen - Radio Ga Ga'],
	},
	rhapsody: {
		level: 'open',
		keywords: [],
		replies: [
			{
				id: 'rhapsody.1',
				parts: ['Six minutes of opera, rock, and pure madness — Bohemian Rhapsody never stays in one box!'],
			},
		],
		sources: ['Queen - Bohemian Rhapsody'],
	},
	dont_stop_me_now: {
		level: 'open',
		keywords: [],
		replies: [
			{
				id: 'dont_stop_me_now.1',
				parts: ['Having a good time, having a good time! That one moves at full tilt, darling.'],
			},
		],
		sources: ["Queen - Don't Stop Me Now"],
	},
};
