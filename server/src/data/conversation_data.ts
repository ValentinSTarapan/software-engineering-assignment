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
    type TopicFileInterface
} from "group-4-shared";
import {GREETINGS_TOPICS} from "./topics/greetings.ts";
import {REDIRECT_TOPICS} from "./topics/redirects.ts";
import {EARLY_LIFE_TOPICS} from "./topics/early_life.ts";
import {MUSIC_TOPICS} from "./topics/music.ts";
import {PERFORMANCE_TOPICS} from "./topics/performances.ts";
import {PERSONAL_TOPICS} from "./topics/personal.ts";
import {CAREFUL_TOPICS} from "./topics/careful.ts";
import {SMALL_TALK_TOPICS} from "./topics/small_talk.ts";

/**
 * Every topic file Freddie uses. A new topic file needs one import above and one entry here.
 *
 * Side Effects: None.
 *
 * How to use:
 * const data = await createConversationData(CONVERSATION_META, TOPIC_FILES);
 */
export const TOPIC_FILES: readonly TopicFileInterface[] = [
    GREETINGS_TOPICS,
    REDIRECT_TOPICS,
    EARLY_LIFE_TOPICS,
    MUSIC_TOPICS,
    PERFORMANCE_TOPICS,
    PERSONAL_TOPICS,
    CAREFUL_TOPICS,
    SMALL_TALK_TOPICS
];

/**
 * Finds topic ids that appear in more than one topic file.
 *
 * Side Effects: None.
 *
 * How to use:
 * const duplicateIds = findDuplicateTopicIds(topicFiles);
 */
function findDuplicateTopicIds(topicFiles: ReadonlyArray<TopicFileInterface>): ReadonlyArray<string> {
    return findRepeatedValues(topicFiles.flatMap(topicFile => Object.keys(topicFile)));
}

/**
 * Combines the topic files into one record of topics. If two files share an id, the later file
 * silently wins, so findDuplicateTopicIds must run first.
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
 * Builds the full conversation data from the meta file and the topic files. Returns an ErrorRecord
 * naming the clashing ids if any topic id appears in more than one file. Takes the files as
 * arguments so tests can pass in made-up data.
 *
 * Side Effects: None.
 *
 * How to use:
 * const data = await createConversationData(CONVERSATION_META, TOPIC_FILES);
 * if (data instanceof ErrorRecord) { ... }
 */
export async function createConversationData(meta: MetaFileInterface, topicFiles: ReadonlyArray<TopicFileInterface>): Promise<ConversationDataInterface | ErrorRecord> {
    const duplicateIds = findDuplicateTopicIds(topicFiles);
    if (duplicateIds.length > 0) {
        return new ErrorRecord(`Duplicates detected. ${duplicateIds.join(', ')}`);
    }
    return {...meta, topics: createMergedTopics(topicFiles)};
}
