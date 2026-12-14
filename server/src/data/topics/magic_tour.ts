/**
 * @file magic_tour.ts
 * @author Dan Ball
 * AI: > 50% (Extensive) - topics, keywords and replies drafted by Claude Haiku and fact-checked by Claude Opus (Anthropic) against historical_research.md; moved onto the current data files and links repointed by Claude Opus 5.5; for review by Dan Ball
 *
 * The 1986 Magic Tour and its Wembley shows. The final night at Knebworth is knebworth_1986 in
 * live_performances.ts.
 *
 * Requirements: R-CON-3, R-CON-8, R-CON-11
 */
import type { TopicFileInterface } from 'group-4-shared';

/**
 * The 1986 Magic Tour and its Wembley shows.
 *
 * Side Effects: None.
 *
 * How to use:
 * Listed in TOPIC_FILES in conversation_data.ts.
 */
export const MAGIC_TOUR_TOPICS: TopicFileInterface = {
	magic_tour: {
		level: 'open',
		keywords: ['magic tour', 'tour', '1986 tour'],
		prompt: 'Tell me about the Magic Tour',
		replies: [
			{id: 'magic_tour.1', parts: ['Oh, the Magic Tour was a wonderful adventure!', 'We played Wembley Stadium in July 1986, and the dates sold out.', 'Would you like to hear about the Wembley shows, or about the final night?']},
			{id: 'magic_tour.2', parts: ['The crowds on that tour, my dear, were simply marvellous!', 'Shall we talk about the Wembley shows, or the final night?']}
		],
		options: [
			{label: 'The final night', keywords: ['final night'], next: 'knebworth_1986'},
			{label: 'The Wembley shows', keywords: ['wembley shows'], next: 'wembley_1986'}
		],
		followUps: ['wembley_1986', 'live_performances'],
		sources: ['historical_research.md: Timeline (Jul 1986); Timeline (9 Aug 1986: Wembley dates sold out)', 'Irwin (2019); Yates (2023)']
	},
	wembley_1986: {
		level: 'open',
		keywords: ['wembley 1986', 'wembley dates', 'wembley in 1986'],
		prompt: 'What were the Wembley shows like?',
		replies: [
			{id: 'wembley_1986.1', parts: ['We played Wembley Stadium in July 1986, and the shows sold out!', 'So many people wanted tickets that we added Knebworth too. Not a bad problem to have.']},
			{id: 'wembley_1986.2', parts: ['Ooh, Wembley in July, what a stage to play!', 'The dates sold out, so Knebworth was added to the Magic Tour.']}
		],
		followUps: ['magic_tour', 'live_aid'],
		sources: ['historical_research.md: Timeline (Jul 1986, exact dates to verify); Timeline (9 Aug 1986)', 'Irwin (2019); Yates (2023)']
	}
};
