/**
 * @file conversation_data.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and outline comment by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */

import {ErrorRecord, type TopicFileInterface} from "group-4-shared";

/**
 * Outline (replace with real JSDoc once written):
 * Imports meta.ts and every topics/*.ts file and combines them into one ConversationDataInterface.
 * Must check for duplicate topic ids explicitly: spreading two objects with the same key silently keeps only the last one.
 *
 * Requirements: R-ARC-5, R-SEC-4
 * Plan: https://claude.ai/artifact/97eSTghc7cGGuaBVichvhX
 */
function findDuplicateTopicIds(topicFiles: ReadonlyArray<TopicFileInterface>):ReadonlyArray<string>{
    const allIds:ReadonlyArray<string> = topicFiles.flatMap(topicFile => Object.keys(topicFile))
    const repeatIds:ReadonlyArray<string> = allIds.filter((topicId,index) => index !== allIds.indexOf(topicId))
    const uniqueRepeatIds:ReadonlySet<string> = new Set(repeatIds)
    return Array.from(uniqueRepeatIds);
}
function createMergedTopics(topicFiles: ReadonlyArray<TopicFileInterface>):TopicFileInterface{
    return Object.assign({}, ...topicFiles)
}