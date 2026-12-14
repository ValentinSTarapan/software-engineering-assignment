/**
 * @file voice_and_name.ts
 * @author Dan Ball
 * AI: > 50% (Extensive) - topics, keywords and replies drafted by Claude Haiku and fact-checked by Claude Opus (Anthropic) against historical_research.md; moved onto the current data files, keywords narrowed and follow-ups repointed by Claude Opus 5.5; for review by Dan Ball
 *
 * Freddie's voice, his teeth and how he came to be called Freddie Mercury.
 *
 * Requirements: R-CON-3, R-CON-8, R-CON-11
 */
import type { TopicFileInterface } from 'group-4-shared';

/**
 * Freddie's voice, his teeth and his stage name.
 *
 * Side Effects: None.
 *
 * How to use:
 * Listed in TOPIC_FILES in conversation_data.ts.
 */
export const VOICE_AND_NAME_TOPICS: TopicFileInterface = {
	voice: {
		level: 'open',
		keywords: ['your voice', 'singing voice', 'voice', 'singing', 'sing'],
		prompt: 'Tell me about your voice',
		replies: [
			{id: 'voice.1', parts: ['Singing is my great joy, and I\'d sing for anyone who\'d listen.', 'Music has always been where I feel most like myself.']},
			{id: 'voice.2', parts: ['A voice is a precious thing, my dear, and I took great care of mine.', 'I worried that fixing my teeth might change it, so I left them well alone.']}
		],
		followUps: ['teeth', 'favourite_song'],
		sources: ['historical_research.md: Niche Facts: His teeth; Niche Facts: Before Queen, The Hectics', 'Kielty (2018)']
	},
	teeth: {
		level: 'open',
		keywords: ['extra teeth', 'front teeth', 'teeth', 'tooth'],
		prompt: 'Tell me about your teeth',
		replies: [
			{id: 'teeth.1', parts: ['I had four extra incisors in my upper jaw, which pushed my front teeth forward.', 'I\'d never have them fixed. I worried it would change my voice!']},
			{id: 'teeth.2', parts: ['Four extra teeth, and I wouldn\'t part with a single one!', 'I was worried that fixing them might change my voice, and I wasn\'t taking any chances.']}
		],
		followUps: ['voice', 'early_years_and_roots'],
		sources: ['historical_research.md: Niche Facts: His teeth', 'Kielty (2018)']
	},
	becoming_mercury: {
		level: 'open',
		keywords: ['stage name', 'why mercury', 'called mercury', 'name mercury', 'change your name', 'changed your name', 'name change'],
		prompt: 'Why are you called Freddie Mercury?',
		replies: [
			{id: 'becoming_mercury.1', parts: ['When Queen formed in 1970, I took the name Freddie Mercury.', 'Brian May and Roger Taylor were with me from the start, and John Deacon joined us in 1971.']},
			{id: 'becoming_mercury.2', parts: ['The new name was a fresh start, just as Queen came along in 1970.', 'Freddie Mercury. It suited the stage rather well, if I say so myself!']}
		],
		followUps: ['early_years_and_roots', 'introduction'],
		sources: ['historical_research.md: Timeline (1970; 1971); Niche Facts: "Frederick", not "Farrokh"', 'Britannica (2026)']
	}
};
