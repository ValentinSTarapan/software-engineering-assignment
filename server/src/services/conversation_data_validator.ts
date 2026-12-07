/**
 * @file conversation_data_validator.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton, JSDoc and formatting by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 *
 * Checks Freddie's conversation data for mistakes TypeScript can't catch: reply ids, empty replies,
 * references to topics that don't exist, option counts, shared keywords and buttons with no text.
 *
 * Requirements: R-CON-2, R-SEC-4
 */

import {type ConversationDataInterface, ErrorRecord, findRepeatedValues, type ReplyInterface, type TopicInterface} from "group-4-shared";

/**
 * Runs every check on the conversation data. Returns the data unchanged if it passes, or one
 * ErrorRecord listing every problem found, separated by semicolons.
 *
 * Side Effects: None.
 *
 * How to use:
 * const result = await validateConversationData(data);
 * if (result instanceof ErrorRecord) { ... }
 */
export async function validateConversationData(data: ConversationDataInterface): Promise<ConversationDataInterface | ErrorRecord> {
    const problems: ReadonlyArray<string> = [
        ...checkTopicReplies(data),
        ...checkFallbackReplies(data),
        ...checkStarterTargets(data),
        ...checkTopicReferences(data),
        ...checkOptionCounts(data),
        ...findSharedKeywords(data),
        ...checkStarterPrompts(data),
        ...checkFollowUpPrompts(data),
    ];
    if (problems.length > 0) {
        return new ErrorRecord(`Conversation data failed validation. ${problems.join('; ')}`);
    }
    return data;
}

/**
 * Checks every topic's replies, using the topic's id as the expected reply id prefix.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkTopicReplies(data);
 */
function checkTopicReplies(data: ConversationDataInterface): ReadonlyArray<string> {
    return Object.entries(data.topics).flatMap(([topicId, topic]) => {
        return checkReplyList(topic.replies, topicId);
    });
}

/**
 * Checks the fallback replies, which must have ids of the form fallback.number.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkFallbackReplies(data);
 */
function checkFallbackReplies(data: ConversationDataInterface): ReadonlyArray<string> {
    return checkReplyList(data.fallbacks, 'fallback');
}

/**
 * Finds reply ids used more than once within one list of replies. Together with the prefix check,
 * this makes every reply id unique across all the data.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = findDuplicateReplyIds(topic.replies, 'hello');
 */
function findDuplicateReplyIds(replies: ReadonlyArray<ReplyInterface>, prefix: string): ReadonlyArray<string> {
    const duplicates = findRepeatedValues(replies.map(reply => reply.id));
    return duplicates.map(replyId => `${prefix}: reply id '${replyId}' is used more than once`);
}

/**
 * Checks one list of replies: that it isn't empty, has no duplicate ids, and that every reply has a
 * correctly prefixed id and no empty parts.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkReplyList(topic.replies, 'hello');
 */
function checkReplyList(replies: ReadonlyArray<ReplyInterface>, prefix: string): ReadonlyArray<string> {
    if (replies.length === 0) return [`${prefix}: has no replies`];

    return [
        ...findDuplicateReplyIds(replies, prefix),
        ...replies.flatMap(reply => [...checkReplyId(reply.id, prefix), ...checkReplyParts(reply)]),
    ];
}

/**
 * Checks a reply id is exactly the prefix, a dot, then a number, e.g. hello.1.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkReplyId('hello.1', 'hello');
 */
function checkReplyId(replyId: string, prefix: string): ReadonlyArray<string> {
    const pattern = new RegExp(`^${prefix}\\.\\d+$`);
    return (pattern.test(replyId) ? [] : [`reply '${replyId}': id should look like '${prefix}.<number>'`]);
}

/**
 * Checks a reply has at least one part and that no part is blank.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkReplyParts(reply);
 */
function checkReplyParts(reply: ReplyInterface): ReadonlyArray<string> {
    if (reply.parts.length === 0) {
        return [`${reply.id} has no parts`];
    }
    if (reply.parts.some(part => part.trim().length === 0)) {
        return [`${reply.id} has an empty part.`];
    }
    return [];
}

/**
 * Says whether a topic with this id exists. Uses Object.hasOwn so inherited names like toString
 * don't count as topics.
 *
 * Side Effects: None.
 *
 * How to use:
 * if (topicExists('hello', data)) { ... }
 */
function topicExists(topicId: string, data: ConversationDataInterface): boolean {
    return Object.hasOwn(data.topics, topicId);
}

/**
 * Checks every starter names a topic that exists.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkStarterTargets(data);
 */
function checkStarterTargets(data: ConversationDataInterface): ReadonlyArray<string> {
    return data.starters.flatMap(starterId =>
        topicExists(starterId, data) ? [] : [`starter ${starterId}: no topic with that id`]);
}

/**
 * Checks every topic's options and follow-ups point to topics that exist.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkTopicReferences(data);
 */
function checkTopicReferences(data: ConversationDataInterface): ReadonlyArray<string> {
    return Object.entries(data.topics).flatMap(([topicId, topic]) => [
        ...checkOptionTargets(topicId, topic, data),
        ...checkFollowUpTargets(topicId, topic, data),
    ]);
}

/**
 * Checks each of a topic's options has a next topic that exists.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkOptionTargets('favourite_song', topic, data);
 */
function checkOptionTargets(topicId: string, topic: TopicInterface, data: ConversationDataInterface): ReadonlyArray<string> {
    return (topic.options ?? []).flatMap(option =>
        topicExists(option.next, data) ? [] : [`${topicId}: option ${option.label} points to missing topic ${option.next}`]);
}

/**
 * Checks each of a topic's follow-ups names a topic that exists.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkFollowUpTargets('hello', topic, data);
 */
function checkFollowUpTargets(topicId: string, topic: TopicInterface, data: ConversationDataInterface): ReadonlyArray<string> {
    return (topic.followUps ?? []).flatMap(followUpId =>
        topicExists(followUpId, data) ? [] : [`${topicId}: follow-up ${followUpId} points to missing topic`]);
}

/**
 * Checks every topic that has options has between two and four of them. Topics without options
 * are fine.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkOptionCounts(data);
 */
function checkOptionCounts(data: ConversationDataInterface): ReadonlyArray<string> {
    return Object.entries(data.topics).flatMap(([topicId, topic]) => {
        const count = topic.options?.length;
        if (count === undefined) return [];
        if (count >= 2 && count <= 4) return [];
        return [`topic ${topicId} has ${count} options. Needs 2-4 options.`];
    });
}

/**
 * Finds keywords that belong to more than one topic, ignoring case and surrounding spaces, and
 * names the topics that share each one.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = findSharedKeywords(data);
 */
function findSharedKeywords(data: ConversationDataInterface): ReadonlyArray<string> {
    const topicKeywords = Object.entries(data.topics).map(([topicId, topic]) => ({
        topicId,
        keywords: Array.from(new Set(topic.keywords.map(keyword => keyword.trim().toLowerCase())))
    }));
    const sharedKeywords = findRepeatedValues(topicKeywords.flatMap(entry => entry.keywords));

    return sharedKeywords.map(keyword => {
        const owners = topicKeywords
            .filter(entry => entry.keywords.includes(keyword))
            .map(entry => entry.topicId);
        return `keyword '${keyword}' is shared by topics: ${owners.join(', ')}`;
    });
}

/**
 * Checks that a topic shown as a button has a non-blank prompt for the button's text. Skips topics
 * that don't exist, since checkStarterTargets and checkFollowUpTargets already report those.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkTargetHasPrompt('introduction', 'starter', data);
 */
function checkTargetHasPrompt(targetId: string, source: string, data: ConversationDataInterface): ReadonlyArray<string> {
    if (!topicExists(targetId, data)) return [];
    const prompt = data.topics[targetId]?.prompt;
    if (prompt !== undefined && prompt.trim().length > 0) return [];
    return [`${source} points to topic ${targetId}, which has no prompt`];
}

/**
 * Checks every starter topic has a prompt for its button.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkStarterPrompts(data);
 */
function checkStarterPrompts(data: ConversationDataInterface): ReadonlyArray<string> {
    return data.starters.flatMap(starterId => checkTargetHasPrompt(starterId, 'starter', data));
}

/**
 * Checks every follow-up target has a prompt for its button.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkFollowUpPrompts(data);
 */
function checkFollowUpPrompts(data: ConversationDataInterface): ReadonlyArray<string> {
    return Object.entries(data.topics).flatMap(([topicId, topic]) =>
        (topic.followUps ?? []).flatMap(followUpId =>
            checkTargetHasPrompt(followUpId, `topic '${topicId}' follow-up`, data)));
}
