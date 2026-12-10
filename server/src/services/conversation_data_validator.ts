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

import {
	type ConversationDataInterface,
	ErrorRecord,
	findRepeatedValues,
	type ReplyInterface,
	topicExists,
	type TopicInterface,
} from 'group-4-shared';

/**
 * Runs every structural and reference check on the conversation data. Returns the original data
 * unchanged when valid, or a single ErrorRecord joining every validation error with `; `.
 *
 * @param {ConversationDataInterface} data - Combined conversation metadata and topics to validate.
 * @returns {Promise<ConversationDataInterface | ErrorRecord>} Validated data or an ErrorRecord with all failures.
 *
 * Side Effects: None.
 *
 * How to use:
 * const result = await validateConversationData(data);
 * if (result instanceof ErrorRecord) { ... }
 */
export async function validateConversationData(
	data: ConversationDataInterface,
): Promise<ConversationDataInterface | ErrorRecord> {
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
 * Validates the reply list of every topic in `data.topics`, requiring each reply id to use its
 * own `topicId` prefix.
 *
 * @param {ConversationDataInterface} data - Conversation data containing topics to inspect.
 * @returns {ReadonlyArray<string>} Validation error messages for topic replies.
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
 * Validates `data.fallbacks`, requiring every fallback reply id to follow the `fallback.<number>`
 * format.
 *
 * @param {ConversationDataInterface} data - Conversation data containing fallback replies.
 * @returns {ReadonlyArray<string>} Validation error messages for fallback replies.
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
 * Finds reply ids that appear more than once within a single reply list. Combined with prefix
 * checks, this keeps reply ids unique across the conversation dataset.
 *
 * @param {ReadonlyArray<ReplyInterface>} replies - Reply variants within a single topic or fallback list.
 * @param {string} prefix - Expected id prefix (topic id or `'fallback'`) used in error messages.
 * @returns {ReadonlyArray<string>} Error messages for duplicate reply ids in the list.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = findDuplicateReplyIds(topic.replies, 'hello');
 */
function findDuplicateReplyIds(replies: ReadonlyArray<ReplyInterface>, prefix: string): ReadonlyArray<string> {
	const duplicates = findRepeatedValues(replies.map((reply) => reply.id));
	return duplicates.map((replyId) => `${prefix}: reply id '${replyId}' is used more than once`);
}

/**
 * Validates a reply list: ensures it is non-empty, has no duplicate reply ids, and that every reply
 * matches `<prefix>.<digits>` and contains non-empty text parts.
 *
 * @param {ReadonlyArray<ReplyInterface>} replies - Reply variants to check.
 * @param {string} prefix - Expected id prefix for every reply in the list.
 * @returns {ReadonlyArray<string>} All validation error messages found for the list.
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
		...replies.flatMap((reply) => [...checkReplyId(reply.id, prefix), ...checkReplyParts(reply)]),
	];
}

/**
 * Verifies that a reply id matches `^<prefix>\.\d+$` (for example `hello.1`).
 *
 * @param {string} replyId - Reply identifier to validate.
 * @param {string} prefix - Expected prefix before the dot and numeric index.
 * @returns {ReadonlyArray<string>} Error message if the format does not match, otherwise `[]`.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkReplyId('hello.1', 'hello');
 */
function checkReplyId(replyId: string, prefix: string): ReadonlyArray<string> {
	const pattern = new RegExp(`^${prefix}\\.\\d+$`);
	return pattern.test(replyId) ? [] : [`reply '${replyId}': id should look like '${prefix}.<number>'`];
}

/**
 * Verifies that a reply contains at least one bubble part and that no part is empty or whitespace-only.
 *
 * @param {ReplyInterface} reply - Reply object whose `parts` array is checked.
 * @returns {ReadonlyArray<string>} Error messages for missing or blank reply parts.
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
	if (reply.parts.some((part) => part.trim().length === 0)) {
		return [`${reply.id} has an empty part.`];
	}
	return [];
}

/**
 * Verifies that every topic id listed in `data.starters` exists in `data.topics`.
 *
 * @param {ConversationDataInterface} data - Conversation data containing starters and topics.
 * @returns {ReadonlyArray<string>} Error messages for starter ids pointing to missing topics.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkStarterTargets(data);
 */
function checkStarterTargets(data: ConversationDataInterface): ReadonlyArray<string> {
	return data.starters.flatMap((starterId) =>
		topicExists(starterId, data) ? [] : [`starter ${starterId}: no topic with that id`],
	);
}

/**
 * Checks that all `options[].next` and `followUps` topic references across all topics point to
 * existing entries in `data.topics`.
 *
 * @param {ConversationDataInterface} data - Conversation data containing all topics.
 * @returns {ReadonlyArray<string>} Combined option and follow-up reference error messages.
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
 * Verifies that each option's `next` field on a topic references an existing topic id.
 *
 * @param {string} topicId - Id of the topic owning the options.
 * @param {TopicInterface} topic - Topic definition whose `options` are inspected.
 * @param {ConversationDataInterface} data - Full conversation data used to check target existence.
 * @returns {ReadonlyArray<string>} Error messages for options targeting missing topics.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkOptionTargets('favourite_song', topic, data);
 */
function checkOptionTargets(
	topicId: string,
	topic: TopicInterface,
	data: ConversationDataInterface,
): ReadonlyArray<string> {
	return (topic.options ?? []).flatMap((option) =>
		topicExists(option.next, data)
			? []
			: [`${topicId}: option ${option.label} points to missing topic ${option.next}`],
	);
}

/**
 * Verifies that each follow-up topic id on a topic exists in `data.topics`.
 *
 * @param {string} topicId - Id of the topic owning the follow-ups.
 * @param {TopicInterface} topic - Topic definition whose `followUps` are inspected.
 * @param {ConversationDataInterface} data - Full conversation data used to check target existence.
 * @returns {ReadonlyArray<string>} Error messages for follow-ups targeting missing topics.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkFollowUpTargets('hello', topic, data);
 */
function checkFollowUpTargets(
	topicId: string,
	topic: TopicInterface,
	data: ConversationDataInterface,
): ReadonlyArray<string> {
	return (topic.followUps ?? []).flatMap((followUpId) =>
		topicExists(followUpId, data) ? [] : [`${topicId}: follow-up ${followUpId} points to missing topic`],
	);
}

/**
 * Checks that any topic defining `options` has between 2 and 4 options inclusive. Topics with
 * `undefined` options pass without error.
 *
 * @param {ConversationDataInterface} data - Conversation data containing topics to check.
 * @returns {ReadonlyArray<string>} Error messages for topics outside the 2–4 option range.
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
 * Detects keywords shared across multiple topics after trimming and lowercasing (deduplicated per
 * topic first so a topic repeating its own keyword is not flagged as shared).
 *
 * @param {ConversationDataInterface} data - Conversation data containing topics and keywords.
 * @returns {ReadonlyArray<string>} Error messages listing shared keywords and their owning topic ids.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = findSharedKeywords(data);
 */
function findSharedKeywords(data: ConversationDataInterface): ReadonlyArray<string> {
	const topicKeywords = Object.entries(data.topics).map(([topicId, topic]) => ({
		topicId,
		keywords: Array.from(new Set(topic.keywords.map((keyword) => keyword.trim().toLowerCase()))),
	}));
	const sharedKeywords = findRepeatedValues(topicKeywords.flatMap((entry) => entry.keywords));

	return sharedKeywords.map((keyword) => {
		const owners = topicKeywords.filter((entry) => entry.keywords.includes(keyword)).map((entry) => entry.topicId);
		return `keyword '${keyword}' is shared by topics: ${owners.join(', ')}`;
	});
}

/**
 * Checks that an existing target topic defines a non-blank `prompt` for button display. Missing
 * topics are skipped here because target existence is checked separately.
 *
 * @param {string} targetId - Topic id expected to have a prompt.
 * @param {string} source - Label describing where the reference came from (starter or follow-up).
 * @param {ConversationDataInterface} data - Conversation data containing target topics.
 * @returns {ReadonlyArray<string>} Error message if the existing topic lacks a non-blank prompt.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkTargetHasPrompt('introduction', 'starter', data);
 */
function checkTargetHasPrompt(
	targetId: string,
	source: string,
	data: ConversationDataInterface,
): ReadonlyArray<string> {
	if (!topicExists(targetId, data)) return [];
	const prompt = data.topics[targetId]?.prompt;
	if (prompt !== undefined && prompt.trim().length > 0) return [];
	return [`${source} points to topic ${targetId}, which has no prompt`];
}

/**
 * Checks that every existing starter topic has a non-blank `prompt`.
 *
 * @param {ConversationDataInterface} data - Conversation data containing starters and topics.
 * @returns {ReadonlyArray<string>} Error messages for starters pointing to promptless topics.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkStarterPrompts(data);
 */
function checkStarterPrompts(data: ConversationDataInterface): ReadonlyArray<string> {
	return data.starters.flatMap((starterId) => checkTargetHasPrompt(starterId, 'starter', data));
}

/**
 * Checks that every existing follow-up target topic has a non-blank `prompt`.
 *
 * @param {ConversationDataInterface} data - Conversation data containing topics and follow-ups.
 * @returns {ReadonlyArray<string>} Error messages for follow-ups pointing to promptless topics.
 *
 * Side Effects: None.
 *
 * How to use:
 * const problems = checkFollowUpPrompts(data);
 */
function checkFollowUpPrompts(data: ConversationDataInterface): ReadonlyArray<string> {
	return Object.entries(data.topics).flatMap(([topicId, topic]) =>
		(topic.followUps ?? []).flatMap((followUpId) =>
			checkTargetHasPrompt(followUpId, `topic '${topicId}' follow-up`, data),
		),
	);
}
