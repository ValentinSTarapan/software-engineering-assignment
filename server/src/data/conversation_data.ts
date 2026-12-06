/**
 * @file conversation_data.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and outline comment by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */

import {
    type ConversationDataInterface,
    ErrorRecord,
    type MetaFileInterface,
    type TopicFileInterface
} from "group-4-shared";
import {CONVERSATION_META} from "./meta.ts";
import {GREETINGS_TOPICS} from "./topics/greetings.ts";
/**
 * Outline (replace with real JSDoc once written):
 * Imports meta.ts and every topics/*.ts file and combines them into one ConversationDataInterface.
 * Must check for duplicate topic ids explicitly: spreading two objects with the same key silently keeps only the last one.
 *
 * Requirements: R-ARC-5, R-SEC-4
 * Plan: https://claude.ai/artifact/97eSTghc7cGGuaBVichvhX
 */
export const TOPIC_FILES: readonly TopicFileInterface[] = [GREETINGS_TOPICS];

function findDuplicateTopicIds(topicFiles: ReadonlyArray<TopicFileInterface>):ReadonlyArray<string>{
    const allIds:ReadonlyArray<string> = topicFiles.flatMap(topicFile => Object.keys(topicFile))
    const repeatIds:ReadonlyArray<string> = allIds.filter((topicId,index) => index !== allIds.indexOf(topicId))
    const uniqueRepeatIds:ReadonlySet<string> = new Set(repeatIds)
    return Array.from(uniqueRepeatIds);
}
function createMergedTopics(topicFiles: ReadonlyArray<TopicFileInterface>):TopicFileInterface{
    return Object.assign({}, ...topicFiles)
}
export async function createConversationData(meta:MetaFileInterface, topicFiles: ReadonlyArray<TopicFileInterface>):Promise<ConversationDataInterface | ErrorRecord>{
    const dupesFound = findDuplicateTopicIds(topicFiles);
    if (dupesFound.length > 0){
        return new ErrorRecord(`Duplicates detected. ${dupesFound.join(', ')}`);
    }
    return {...meta,topics:createMergedTopics(topicFiles)};
}