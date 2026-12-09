/**
 * @file conversation_data.ts
 * @author Dan Ball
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

/**
 * Ordered list of all topic file maps included in Freddie's conversation dataset. Adding a new
 * topic file requires importing it above and registering it here.
 *
 * Side Effects: None.
 *
 * How to use:
 * const data = await createConversationData(CONVERSATION_META, TOPIC_FILES);
 */
export const TOPIC_FILES: readonly TopicFileInterface[] = [GREETINGS_TOPICS, REDIRECT_TOPICS];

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
