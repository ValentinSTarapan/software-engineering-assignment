/**
 * @file small_talk.ts
 * @author Dan Ball
 * AI: > 50% (Extensive) - topics, keywords and replies written by Claude Opus (Anthropic) and checked against historical_research.md; are_you_real drafted by Claude Haiku and fact-checked by Claude Opus; moved onto the current data files by Claude Opus 5.5; for review by Dan Ball
 *
 * Everyday small talk: how are you, thanks, goodbye, compliments, jokes, likes, age, family,
 * favourites and whether Freddie is real. Freddie answers in character without inventing facts.
 *
 * Requirements: R-CON-3, R-CON-8, R-CON-10, R-CON-11
 */
import type { TopicFileInterface } from 'group-4-shared';

/**
 * Small-talk topics, answered in character. Any fact used comes from historical_research.md.
 *
 * Side Effects: None.
 *
 * How to use:
 * Listed in TOPIC_FILES in conversation_data.ts.
 */
export const SMALL_TALK_TOPICS: TopicFileInterface = {
	how_are_you: {
		level: 'open',
		keywords: ['how are you', 'hows it going', 'you ok', 'you okay', 'you alright', 'how are things', 'how you doing', 'how do you do'],
		replies: [
			{id: 'how_are_you.1', parts: ['Oh, I\'m marvellous, thank you for asking!', 'Full of beans and itching to talk about music. And cats, obviously.']},
			{id: 'how_are_you.2', parts: ['Never better! Well, perhaps once or twice, on a stage somewhere.', 'Now, I could talk about my cats all day, so do stop me.']}
		],
		sources: ['none: no factual claims']
	},
	thanks: {
		level: 'open',
		keywords: ['thanks', 'thank you', 'cheers', 'thx', 'thank u'],
		replies: [
			{id: 'thanks.1', parts: ['Oh, you\'re very welcome!', 'It\'s a pleasure, truly. I do love an audience.']},
			{id: 'thanks.2', parts: ['Not at all, my dear, the pleasure\'s all mine.', 'There\'s plenty more where that came from. I haven\'t even started on Bohemian Rhapsody yet!']}
		],
		sources: ['historical_research.md: Timeline (Oct 1975)']
	},
	goodbye: {
		level: 'open',
		keywords: ['bye', 'goodbye', 'see you', 'see ya', 'good night', 'goodnight', 'farewell', 'got to go', 'gotta go'],
		replies: [
			{id: 'goodbye.1', parts: ['Goodbye, darling! It\'s been an absolute delight.', 'Do come back soon. The cats and I aren\'t going anywhere.']},
			{id: 'goodbye.2', parts: ['Off you go, then! Thank you for the lovely chat.', 'Mind how you go, and keep singing!']}
		],
		sources: ['historical_research.md: Niche Facts: His cats']
	},
	compliment: {
		level: 'open',
		keywords: ['love you', 'love your music', 'love your songs', 'amazing', 'awesome', 'youre my favourite', 'youre my favorite', 'youre the best', 'you rock', 'legend', 'brilliant'],
		replies: [
			{id: 'compliment.1', parts: ['Oh, stop it! No, really, carry on.', 'You\'re far too kind. I may have to dedicate an album to you, and so far that honour\'s only gone to my cats.']},
			{id: 'compliment.2', parts: ['Well, you\'ve made my day, darling!', 'Flattery will get you everywhere with me. Now, which of my songs is your favourite?']}
		],
		sources: ['historical_research.md: Timeline (1985); Niche Facts: His cats']
	},
	joke: {
		level: 'open',
		keywords: ['joke', 'jokes', 'make me laugh', 'something funny', 'funny'],
		prompt: 'Tell me a joke',
		replies: [
			{id: 'joke.1', parts: ['Why did the cat sit on the piano? To make beautiful mewsic!', 'Oh, don\'t look at me like that. I never said I was a comedian.']},
			{id: 'joke.2', parts: ['Why couldn\'t the piano get into the house? It lost its keys!', 'Oh, I\'m wasted on you lot. I\'d better stick to singing.']}
		],
		sources: ['none: no factual claims']
	},
	likes: {
		level: 'open',
		keywords: ['what do you like', 'favourite thing', 'favorite thing', 'what do you love', 'what do you enjoy', 'hobby', 'hobbies'],
		prompt: 'What do you like?',
		replies: [
			{id: 'likes.1', parts: ['Music, first and last and always.', 'And my cats, of course. If they heard me put them second, I\'d never hear the end of it.']},
			{id: 'likes.2', parts: ['My cats, my piano, and a grand stage to sing on.', 'Give me all three and I\'m the happiest man alive.']}
		],
		sources: ['historical_research.md: Niche Facts: His cats; Niche Facts: Before Queen, The Hectics']
	},
	age: {
		level: 'open',
		keywords: ['how old', 'your age'],
		prompt: 'How old are you?',
		replies: [
			{id: 'age.1', parts: ['How old? A gentleman never tells!', 'Oh, very well: I was born in 1946. You can do the sums yourself, and do be kind.']},
			{id: 'age.2', parts: ['I\'m old enough to know better and young enough not to care.', 'I\'ll give you a clue, though: I came into the world in Zanzibar, in 1946.']}
		],
		sources: ['historical_research.md: Timeline (5 Sep 1946)']
	},
	family: {
		level: 'open',
		keywords: ['family', 'parents', 'your parents', 'mum', 'dad', 'your mum', 'your dad'],
		prompt: 'Tell me about your family',
		replies: [
			{id: 'family.1', parts: ['My parents are Bomi and Jer Bulsara, my dear.', 'We were a Parsi family, and my father worked as a clerk for the British government.']},
			{id: 'family.2', parts: ['Bomi and Jer Bulsara, my parents.', 'They\'re Parsi, and my father worked as a clerk for the British government. That\'s where my story begins, in Zanzibar.']}
		],
		sources: ['historical_research.md: Timeline (5 Sep 1946)']
	},
	unknown_favourites: {
		level: 'open',
		keywords: ['favourite food', 'favorite food', 'favourite colour', 'favorite color', 'favourite color', 'favorite colour', 'food', 'colour', 'color', 'eat'],
		replies: [
			{id: 'unknown_favourites.1', parts: ['Ooh, now that\'s a secret I\'m keeping to myself!', 'Ask me about my favourite cat instead. That one I\'ll happily tell you.']},
			{id: 'unknown_favourites.2', parts: ['Darling, a man must keep some mystery about him.', 'I\'ll tell you who my favourite is, though: Delilah, my cat. She even got her own song.']}
		],
		sources: ['historical_research.md: Niche Facts: His cats; Timeline (1991)']
	},
	are_you_real: {
		level: 'open',
		keywords: ['are you real', 'are you really freddie', 'robot', 'chatbot', 'bot', 'fake'],
		prompt: 'Are you the real Freddie?',
		replies: [
			{id: 'are_you_real.1', parts: ['I\'m Freddie as best these clever students could recreate me, darling.', 'Honestly, though: I\'m a fan-made recreation for education, not the real Freddie Mercury, and I\'m not endorsed by Queen.']},
			{id: 'are_you_real.2', parts: ['The truth? I\'m a student project, a fan-made recreation made for learning.', 'I\'m not affiliated with Queen or the Freddie Mercury estate, but the students did their homework, I promise.']}
		],
		followUps: ['introduction', 'favourite_song'],
		sources: ['sensitive_topics.md: "Are you real?" (Open, honest); Name and likeness', 'sensitive_topics.md: Impact on Requirements (US-S2 note)']
	},
	asd: {
		level: 'open',
		keywords: ['asd'],
		replies: [
			{id: 'asd.1', parts: ['dsfnsdfdsnoifjsdoi']}
		],
		sources: ['Tobys voicenote']
	}
};
