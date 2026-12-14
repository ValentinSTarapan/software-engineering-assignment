/**
 * @file conversation_data.ts
 * @author Dan Ball & Toby Gore
 * AI: 1% - 20% (Assisted) - file skeleton and JSDoc by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 *
 * Requirements: R-ARC-5, R-SEC-4
 */

import {
	type ConversationDataInterface,
	ErrorRecord,
	findRepeatedValues,
	type MetaFileInterface,
	type TopicFileInterface,
} from 'group-4-shared';
import { GREETINGS_TOPICS } from './topics/greetings.ts';
import { REDIRECT_TOPICS } from './topics/redirects.ts';
import { MUSIC_AND_STAGE_TOPICS } from './topics/music_and_stage.ts';
import { LIFE_AND_STYLE_TOPICS } from './topics/life_and_style.ts';
import { SONGWRITING_AND_HITS_TOPICS } from './topics/songwriting_and_hits.ts';
import { LIVE_PERFORMANCES_TOPICS } from './topics/live_performances.ts';
import { EARLY_YEARS_AND_ROOTS_TOPICS } from './topics/early_years_and_roots.ts';
import { CAREFUL_TOPICS } from './topics/careful_topics.ts';
import { SMALL_TALK_TOPICS } from './topics/small_talk.ts';
import { ALBUMS_AND_SONGS_TOPICS } from './topics/albums_and_songs.ts';
import { MAGIC_TOUR_TOPICS } from './topics/magic_tour.ts';
import { VOICE_AND_NAME_TOPICS } from './topics/voice_and_name.ts';

/**
 * Ordered list of all topic file maps included in Freddie's conversation dataset. Adding a new
 * topic file requires importing it above and registering it here.
 *
 * Side Effects: None.
 *
 * How to use:
 * const data = await createConversationData(CONVERSATION_META, TOPIC_FILES);
 */
export const TOPIC_FILES: readonly TopicFileInterface[] = [
	GREETINGS_TOPICS,
	REDIRECT_TOPICS,
	SONGWRITING_AND_HITS_TOPICS,
	LIVE_PERFORMANCES_TOPICS,
	EARLY_YEARS_AND_ROOTS_TOPICS,
	CAREFUL_TOPICS,
	MUSIC_AND_STAGE_TOPICS,
	LIFE_AND_STYLE_TOPICS,
	SMALL_TALK_TOPICS,
	ALBUMS_AND_SONGS_TOPICS,
	MAGIC_TOUR_TOPICS,
	VOICE_AND_NAME_TOPICS,
];

/**
 * Finds topic ids that appear in more than one topic file so duplicate keys can be rejected
 * before merging.
 *
 * @param {ReadonlyArray<TopicFileInterface>} topicFiles - Topic maps to scan for duplicate keys.
 * @returns {ReadonlyArray<string>} Duplicate topic ids found across `topicFiles`.
 *
 * Side Effects: None.
 *
 * How to use:
 * const duplicateIds = findDuplicateTopicIds(topicFiles);
 */
function findDuplicateTopicIds(topicFiles: ReadonlyArray<TopicFileInterface>): ReadonlyArray<string> {
	return findRepeatedValues(topicFiles.flatMap((topicFile) => Object.keys(topicFile)));
}

/**
 * Shallow-merges all topic files into a single `TopicFileInterface` object. Because later keys
 * overwrite earlier ones in `Object.assign`, callers must check `findDuplicateTopicIds` first.
 *
 * @param {ReadonlyArray<TopicFileInterface>} topicFiles - Topic maps to combine in order.
 * @returns {TopicFileInterface} Merged map of topic ids to topic definitions.
 *
 * Side Effects: None.
 *
 * How to use:
 * const topics = createMergedTopics(topicFiles);
 */
function createMergedTopics(topicFiles: ReadonlyArray<TopicFileInterface>): TopicFileInterface {
	return Object.assign({}, ...topicFiles);
}

/**
 * Builds a complete `ConversationDataInterface` from `meta` and `topicFiles`, or returns an
 * `ErrorRecord` listing any duplicate topic ids across files. Accepts inputs as parameters so unit
 * tests can supply mock datasets.
 *
 * @param {MetaFileInterface} meta - Shared conversation metadata (version, starters, fallbacks).
 * @param {ReadonlyArray<TopicFileInterface>} topicFiles - Topic maps merged into `data.topics`.
 * @returns {Promise<ConversationDataInterface | ErrorRecord>} Built conversation data or an `ErrorRecord` on duplicate ids.
 *
 * Side Effects: None.
 *
 * How to use:
 * const data = await createConversationData(CONVERSATION_META, TOPIC_FILES);
 * if (data instanceof ErrorRecord) { ... }
 */
export async function createConversationData(
	meta: MetaFileInterface,
	topicFiles: ReadonlyArray<TopicFileInterface>,
): Promise<ConversationDataInterface | ErrorRecord> {
	const duplicateIds = findDuplicateTopicIds(topicFiles);
	if (duplicateIds.length > 0) {
		return new ErrorRecord(`Duplicates detected. ${duplicateIds.join(', ')}`);
	}
	return { ...meta, topics: createMergedTopics(topicFiles) };
}
