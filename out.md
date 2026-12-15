/**
 * @file reply_builder.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton, JSDoc and formatting by Claude (Anthropic, Claude Opus 5.5);  all code written by Dan Ball
 *
 * Turns a match result into the messages Freddie sends back.
 * Info notes are not attached yet: they are now a polish until core functionality is working.
 *
 * Requirements: R-CON-10, R-CON-11, R-CON-12, R-CON-24
 */

import type {
	ChatRequestInterface,
	ChatResponseInterface,
	ConversationDataInterface,
	MessageType,
	ReplyInterface,
	TopicInterface,
} from 'group-4-shared';
import type { MatchResultType } from './matching/match_pipeline.ts';
import { SAFETY_MESSAGE } from '../data/safety.ts';

/**
 * Converts a `MatchResultType` into a `ChatResponseInterface` containing safety, topic, or
 * fallback messages. If a matched `topicId` is missing from `data.topics`, falls back to fallback
 * replies rather than throwing.
 *
 * @param {MatchResultType} result - Output produced by `matchMessage`.
 * @param {ConversationDataInterface} data - Loaded conversation topics and fallback replies.
 * @param {ChatRequestInterface} request - Request containing recent reply ids for variant selection.
 * @returns {Promise<ChatResponseInterface>} Response payload containing generated messages.
 *
 * Side Effects: Uses `Math.random()` for reply selection and `Date.now()` for message IDs.
 *
 * How to use:
 * const result = await matchMessage(request, data);
 * const response = await buildReply(result, data, request);
 */
export async function buildReply(
	result: MatchResultType,
	data: ConversationDataInterface,
	request: ChatRequestInterface,
): Promise<ChatResponseInterface> {
	switch (result.kind) {
		case 'safety':
			return { messages: createSafetyMessages() };
		case 'topic': {
			const topic: TopicInterface | undefined = data.topics[result.topicId];
			if (topic === undefined) return { messages: buildFallbackMessages(data, request) };
			const reply = pickReply(topic.replies, request.recentReplyIds);
			return {
				messages: createReplyMessages(
					reply,
					result.topicId,
					topic.options?.map((option) => option.label),
				),
			};
		}
		case 'fallback':
			return { messages: buildFallbackMessages(data, request) };
	}
}

/**
 * Selects a reply variant from `data.fallbacks` and formats its parts as Freddie messages with
 * `topicId` set to `undefined`.
 *
 * @param {ConversationDataInterface} data - Conversation data providing fallback replies.
 * @param {ChatRequestInterface} request - Request carrying `recentReplyIds` to avoid repeats.
 * @returns {ReadonlyArray<MessageType>} Generated fallback messages.
 *
 * Side Effects: Uses `Math.random()` for reply selection and `Date.now()` for message IDs.
 *
 * How to use:
 * return {messages: buildFallbackMessages(data, request)};
 */
function buildFallbackMessages(
	data: ConversationDataInterface,
	request: ChatRequestInterface,
): ReadonlyArray<MessageType> {
	const reply = pickReply(data.fallbacks, request.recentReplyIds);
	return createReplyMessages(reply, undefined, undefined);
}

/**
 * Picks one reply variant at random from variants not listed in `recentReplyIds`. If all variants
 * have already been used recently, falls back to choosing randomly across all `replies`.
 *
 * @param {ReadonlyArray<ReplyInterface>} replies - Candidate reply variants to choose from.
 * @param {ReadonlyArray<string>} recentReplyIds - Reply ids used recently in the conversation.
 * @returns {ReplyInterface} Selected reply variant.
 *
 * Side Effects: Calls `Math.random()` to pick an element.
 *
 * How to use:
 * const reply = pickReply(topic.replies, request.recentReplyIds);
 */
function pickReply(replies: ReadonlyArray<ReplyInterface>, recentReplyIds: ReadonlyArray<string>): ReplyInterface {
	const unused = replies.filter((reply) => !recentReplyIds.includes(reply.id));
	const list = unused.length === 0 ? replies : unused;
	return list[Math.floor(Math.random() * list.length)];
}

/**
 * Maps each text part of a chosen `ReplyInterface` into its own `'freddie'` `MessageType` bubble,
 * sharing the same `topicId` and `reply.id` (`replyId`).
 *
 * @param {ReplyInterface} reply - Chosen reply variant containing text `parts` and `id`.
 * @param {string | undefined} topicId - Matched topic id, or `undefined` when building a fallback.
 * @param {ReadonlyArray<string> | undefined} options - Conversation reply option prompts for the user.
 * @returns {ReadonlyArray<MessageType>} Array of `'freddie'` message bubbles.
 *
 * Side Effects: Calls `Date.now()` when assigning message IDs.
 *
 * How to use:
 * const messages = createReplyMessages(reply, 'hello');
 */
function createReplyMessages(
	reply: ReplyInterface,
	topicId: string | undefined,
	options: ReadonlyArray<string> | undefined,
): ReadonlyArray<MessageType> {
	const audioUrl = resolveAudioUrl(reply.song);

	return reply.parts.map((part, index) => {
		const isLastPart = index === reply.parts.length - 1;
		return {
			id: Date.now() + index,
			text: part,
			sender: 'freddie',
			topicId,
			replyId: reply.id,
			options: isLastPart ? options : undefined,
			audioUrl: isLastPart ? audioUrl : undefined,
		};
	});
}

/**
 * Creates a single `'info'` message containing `SAFETY_MESSAGE`.
 *
 * @returns {ReadonlyArray<MessageType>} Single-element array holding the safety message.
 *
 * Side Effects: Calls `Date.now()` for the message ID.
 *
 * How to use:
 * return {messages: createSafetyMessages()};
 */
function createSafetyMessages(): ReadonlyArray<MessageType> {
	return [{ id: Date.now(), text: SAFETY_MESSAGE, sender: 'info' }];
}

/**
 * Maps known song titles on `ReplyInterface` to static asset URLs served from `server/public/assets`.
 */
const SONG_AUDIO_MAP: Record<string, string> = {
	'Another One Bites the Dust': '/assets/another_one_bites_the_dust.mp3',
	'Bohemian Rhapsody': '/assets/tunderbolts_and_lightning.mp3',
	"Don't Stop Me Now": '/assets/mr_fahrenheit.mp3',
	'Don’t Stop Me Now': '/assets/mr_fahrenheit.mp3',
	'Bicycle Race': '/assets/hey_hey_hey.mp3',
};

/**
 * Resolves a song title to its public asset URL if available.
 *
 * @param {string | undefined} song - Song label attached to a reply variant.
 * @returns {string | undefined} Asset path under `/assets/`, or `undefined` when unmapped.
 */
function resolveAudioUrl(song: string | undefined): string | undefined {
	if (!song) return undefined;
	return SONG_AUDIO_MAP[song];
}
/**
 * @file match_pipeline.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton, JSDoc and formatting by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 *
 * Runs the matching stages in priority order and decides what kind of reply a message gets.
 *
 * Requirements: R-CON-8, R-CON-10, R-CON-15, R-CON-16, R-CON-20, R-CON-21, R-CON-24
 */

import type {ChatRequestInterface, ConversationDataInterface} from "group-4-shared";
import {isSafetyConcern} from "./safety_matcher.ts";
import {findOptionMatch} from "./option_matcher.ts";
import {findRedirectMatch} from "./redirect_matcher.ts";
import {findBestTopic} from "./keyword_matcher.ts";

/**
 * Discriminated union representing the outcome of running the matching pipeline on a message.
 * Consumed server-side by `buildReply` to produce `MessageType` replies.
 */
export type MatchResultType =
    | {readonly kind: 'safety'}
    | {readonly kind: 'topic'; readonly topicId: string}
    | {readonly kind: 'fallback'};

/**
 * Evaluates `request.message.text` through the pipeline in order: safety concern, active topic
 * option match, redirect match, and best keyword match, returning `'fallback'` if none match.
 *
 * @param {ChatRequestInterface} request - Incoming chat request including message and context ids.
 * @param {ConversationDataInterface} data - Conversation data containing topics and options.
 * @returns {Promise<MatchResultType>} Resolved match result indicating safety, topic, or fallback.
 *
 * Side Effects: None.
 *
 * How to use:
 * const result = await matchMessage(request, data);
 * const response = await buildReply(result, data, request);
 */
export async function matchMessage(request: ChatRequestInterface, data: ConversationDataInterface): Promise<MatchResultType> {
    const text = request.message.text;
    if (isSafetyConcern(text)) return {kind: 'safety'};
    const topicId = findOptionMatch(text, data, request.lastTopicId) ?? findRedirectMatch(text, data) ?? findBestTopic(text, data, request.seenTopicIds);
    if (topicId === undefined) return {kind: 'fallback'};
    return {kind: 'topic', topicId};
}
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
/**
 * @file index.ts
 * @author Toby Gore + Sorin Tarapan
 * @AI: 10% - JSDocs on the Freddie database types drafted with Claude and reviewed by the authors; no AI-written logic
 */

export * from './chat_types.js';
export * from './conversation_data_types.js';
export * from './error_record.js';
export * from './tree_types.js';
export * from './helpers/list_helpers.js';
export * from './helpers/topic_helpers.js';

/**
 * Default port used for the local development server.
 */
export const PORT = 5172;
export const replyWaitTime = 2500;
export const replyWaitTimeInterMessage = 300;

/**
 * True when running in a browser context on localhost or 127.0.0.1.
 */
const isLocal =
	typeof window !== 'undefined' &&
	(window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

/**
 * Base URL for API requests, pointing to local `PORT` in local browser runs and the deployed
 * DuckDNS server URL otherwise.
 */
export const SERVER_URL = isLocal ? `http://localhost:${PORT}` : `https://server.freddie.t440s.duckdns.org`;

/**
 * API route path constants shared across client and server.
 */
export class APIRoutes {
	static readonly SEND_MESSAGE = '/api/messages/send';
	static readonly HEALTH = '/api/health/check';
	static readonly ROOT = '/';
}
/**
 * @file chat_file_validation.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and outline comment by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */

/**
 * Outline (replace with real JSDoc once written):
 * Checks an uploaded chat file is a supported ChatFileInterface before the client uses it. Must stay browser-safe (no Node imports).
 *
 * Requirements: R-SAV-6, R-SEC-6
 * Plan: https://claude.ai/artifact/97eSTghc7cGGuaBVichvhX
 */
/**
 * Display the chatbot conversation and handle sending messages.
 * @file ChatWindow.tsx
 * @author Toby Gore + Ben Garratt + Dan Ball
 * @AI: > 10% (Assisted) - JSDocs and formatting by Claude (Anthropic, Claude Opus 5.5)
 */

import {
	type SyntheticEvent,
	type ReactElement,
	useState,
	useEffect,
	useRef,
	type Dispatch,
	type SetStateAction,
} from 'react';

import './ChatWindow.scss';

import { MessageView } from '../MessageView/MessageView';
import { InputBox } from '../InputBox/InputBox';

import {
	MessageTypeSender,
	APIRoutes,
	type MessageType,
	type ChatRequestInterface,
	SERVER_URL,
	replyWaitTime,
	replyWaitTimeInterMessage,
} from '../../../../shared/src/index';

/**
 * Properties required by the ChatWindow component.
 * @author Toby Gore + Ben Garratt
 * @interface ChatWindowProps
 * @property {MessageType[]} messages - The current conversation messages.
 * @property {Dispatch<SetStateAction<MessageType[]>>} setMessages - Updates the conversation messages.
 */
interface ChatWindowProps {
	messages: MessageType[];
	setMessages: Dispatch<SetStateAction<MessageType[]>>;
}

function waitMs(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

function buildConversationContext(history: ReadonlyArray<MessageType>): {
	lastTopicId: string | null;
	recentReplyIds: string[];
	seenTopicIds: string[];
} {
	const lastTopicId = history.at(-1)?.topicId ?? null;
	const seenTopicSet = new Set<string>();
	const recentReplyIds: string[] = [];

	for (const msg of history) {
		if (msg.topicId) {
			seenTopicSet.add(msg.topicId);
		}
		if (msg.replyId && !recentReplyIds.includes(msg.replyId)) {
			recentReplyIds.push(msg.replyId);
		}
	}

	return {
		lastTopicId,
		recentReplyIds: recentReplyIds.slice(-10),
		seenTopicIds: Array.from(seenTopicSet),
	};
}

/**
 * Check whether a message can be sent, alerting the user if it is too long.
 * @author Ben Garratt + Dan Ball
 * @param {string} messageText - The trimmed message text.
 * @returns {boolean} True if the message is not empty and is within the character limit.
 */
function isValidMessage(messageText: string): boolean {
	if (messageText === '') {
		console.warn('Empty message, will not send');
		return false;
	}

	if (messageText.length > 500) {
		alert('Message cannot exceed 500 characters.');
		return false;
	}

	return true;
}

/**
 * Send a chat request to the server and return Freddie's reply messages.
 * @author Toby Gore + Dan Ball
 * @param {ChatRequestInterface} payload - The user's message and the conversation context.
 * @returns {Promise<MessageType[]>} Resolves to Freddie's reply messages.
 * @throws {Error} If the server can't be reached or returns an error.
 */
async function requestReply(payload: ChatRequestInterface): Promise<MessageType[]> {
	const response = await fetch(`${SERVER_URL}${APIRoutes.SEND_MESSAGE}`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(payload),
	});

	if (!response.ok) {
		throw new Error('Server returned an error');
	}

	const rawMessages = await response.text();
	const responseMessages: MessageType[] = JSON.parse(rawMessages);
	return responseMessages;
}

/**
 * Display the chat window and manage communication with the chatbot server.
 * @author Toby Gore + Ben Garratt
 * @param {ChatWindowProps} props - The properties passed to the component.
 * @param {MessageType[]} props.messages - The current conversation messages.
 * @param {Dispatch<SetStateAction<MessageType[]>>} props.setMessages - Updates the conversation messages.
 * @returns {ReactElement} The chatbot conversation interface.
 * @export
 */
export function ChatWindow({ messages, setMessages }: ChatWindowProps): ReactElement {
	const [isDisabled, setIsDisabled] = useState<boolean>(false);
	const messageViewRef = useRef<HTMLDivElement | null>(null);
	const bottomRef = useRef<HTMLDivElement | null>(null);

	/**
	 * Smoothly scrolls the message container to the bottom after new messages render,
	 * scheduling across two animation frames and cleaning up pending frames on update/unmount.
	 */
	useEffect(() => {
		let raf1 = 0;
		let raf2 = 0;

		raf1 = requestAnimationFrame(() => {
			raf2 = requestAnimationFrame(() => {
				const container = messageViewRef.current;
				if (!container) {
					return;
				}

				container.scrollTo({
					top: container.scrollHeight,
					behavior: 'smooth',
				});
			});
		});

		return () => {
			cancelAnimationFrame(raf1);
			cancelAnimationFrame(raf2);
		};
	}, [messages]);

	/**
	 * Append a new message to the current conversation.
	 * @author Toby Gore
	 * @param {MessageType} newMessage - The message to append.
	 * @returns {void}
	 */
	function appendMessage(newMessage: MessageType): void {
		setMessages((prevMessages) => [...prevMessages, newMessage]);
	}

	/**
	 * Send text to the chatbot server as the user's message and show Freddie's reply.
	 * Handles the typing indicator and errors during communication.
	 * @author Toby Gore + Ben Garratt + Dan Ball
	 * @param {string} messageText - The trimmed message text.
	 * @returns {Promise<void>} Resolves when the reply or an error message has been shown.
	 */
	async function sendText(messageText: string): Promise<void> {
		if (isDisabled || !isValidMessage(messageText)) return;
		setIsDisabled(true);

		const userMessage: MessageType = { id: Date.now(), text: messageText, sender: MessageTypeSender.User };
		const payload: ChatRequestInterface = { message: userMessage, ...buildConversationContext(messages) };

		appendMessage(userMessage);
		appendMessage({ id: userMessage.id + 1, text: '', sender: MessageTypeSender.FreddieTyping });

		try {
			const replies = await requestReply(payload);
			await waitMs(replyWaitTime);
			removeTypingIndicator();
			await showReplies(replies);
		} catch (error) {
			console.error('Failed to send message:', error);
			removeTypingIndicator();
			appendMessage({
				id: Date.now(),
				text: "Sorry darling, I'm unable to respond at the moment.",
				sender: MessageTypeSender.Freddie,
			});
		} finally {
			setIsDisabled(false);
		}
	}

	/**
	 * Show Freddie's reply messages one at a time, with a short pause between them.
	 * @author Toby Gore + Dan Ball
	 * @param {MessageType[]} responseMessages - Freddie's reply messages, in order.
	 * @returns {Promise<void>} Resolves when every message has been shown.
	 */
	async function showReplies(responseMessages: MessageType[]): Promise<void> {
		for (let i = 0; i < responseMessages.length; i++) {
			appendMessage(responseMessages[i]);
			if (i < responseMessages.length - 1) {
				await waitMs(replyWaitTimeInterMessage);
			}
		}
	}

	/**
	 * Remove the typing indicator from the current conversation.
	 * @author Toby Gore + Dan Ball
	 * @returns {void}
	 */
	function removeTypingIndicator(): void {
		setMessages((prev) => prev.filter((msg) => msg.sender !== MessageTypeSender.FreddieTyping));
	}

	/**
	 * Handle the message form being submitted: read and clear the text box, then send its text.
	 * @author Toby Gore + Ben Garratt + Dan Ball
	 * @param {SyntheticEvent<HTMLFormElement>} event - The form submission event.
	 * @returns {Promise<void>} Resolves when the message request has completed.
	 */
	async function sendMessage(event: SyntheticEvent<HTMLFormElement>): Promise<void> {
		event.preventDefault();

		const formData = new FormData(event.currentTarget);
		const messageText: string = (formData.get('message') ?? '').toString().trim();

		event.currentTarget.reset();
		await sendText(messageText);
	}

	return (
		<section id="chat-window">
			<div id="conversation-window">
				<MessageView
					messages={messages}
					containerRef={messageViewRef}
					bottomRef={bottomRef}
					onSelectOption={sendText}
				/>

				<InputBox
					sendMessage={sendMessage}
					isDisabled={isDisabled}
				/>
			</div>
		</section>
	);
}
/**
 * @file: AnswerOptions.tsx
 * @author: Dan Ball
 * @AI: > 10% (Assisted) - component outline and JSDocs by Claude (Anthropic, Claude Opus 5.5)
 */

import { type ReactElement } from 'react';
import './AnswerOptions.scss';

/**
 * Properties required by the AnswerOptions component.
 * @interface AnswerOptionsProps
 * @property {ReadonlyArray<string>} options - Labels of the answers the user can choose from.
 * @property {(label: string) => void} onSelect - Called with the label of the answer the user chooses.
 */
interface AnswerOptionsProps {
    options: ReadonlyArray<string>;
    onSelect: (label: string) => void;
}

/**
 * Display the answers to Freddie's latest question as a group of buttons.
 * @author Dan Ball
 * @param {AnswerOptionsProps} props - The properties passed to the component.
 * @param {ReadonlyArray<string>} props.options - Labels of the answers the user can choose from.
 * @param {(label: string) => void} props.onSelect - Called with the label of the answer the user chooses.
 * @returns {ReactElement} The group of answer buttons.
 * @export
 */
export function AnswerOptions({ options, onSelect }: AnswerOptionsProps): ReactElement {
    return (
        <div
            id="answer-options"
            role="group"
            aria-label="Suggested answers"
        >
            {options.map(option => (
                <button
                    type="button"
                    key={option}
                    onClick={() => onSelect(option)}
                >
                    {option}
                </button>
            ))}
        </div>
    );
}
