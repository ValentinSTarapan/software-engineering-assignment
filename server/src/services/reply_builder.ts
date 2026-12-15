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

import {
	type ChatRequestInterface,
	type ChatResponseInterface,
	type ConversationDataInterface,
	type MessageType,
	MessageTypeSender,
	type ReplyInterface,
	type TopicInterface,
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
 * Normalises straight and curly apostrophes so song titles match reliably.
 */
function normaliseSongKey(song: string): string {
	return song.replace(/[’']/g, "'").trim().toLowerCase();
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
	const baseTime = Date.now();
	const audioUrl = resolveAudioUrl(reply.song);

	const textMessages: MessageType[] = reply.parts.map((part, index) => ({
		id: baseTime + index,
		text: part,
		sender: MessageTypeSender.Freddie,
		topicId,
		replyId: reply.id,
		options: !audioUrl && index === reply.parts.length - 1 ? options : undefined,
	}));

	if (!audioUrl) {
		return textMessages;
	}

	const audioMessage: MessageType = {
		id: baseTime + textMessages.length,
		text: reply.parts.join(' '),
		sender: MessageTypeSender.FreddieMediaAudio,
		topicId,
		replyId: reply.id,
		'media-src': audioUrl,
		options,
	};

	return [...textMessages, audioMessage];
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
const SONG_AUDIO_MAP: Readonly<Record<string, string>> = {
	[normaliseSongKey('Another One Bites the Dust')]: '/assets/another_one_bites_the_dust.mp3',
	[normaliseSongKey('Bohemian Rhapsody')]: '/assets/tunderbolts_and_lightning.mp3',
	[normaliseSongKey("Don't Stop Me Now")]: '/assets/mr_fahrenheit.mp3',
	[normaliseSongKey('Bicycle Race')]: '/assets/hey_hey_hey.mp3',
};

/**
 * Resolves a song title to its public asset URL if available.
 *
 * @param {string | undefined} song - Song label attached to a reply variant.
 * @returns {string | undefined} Asset path under `/assets/`, or `undefined` when unmapped.
 */
function resolveAudioUrl(song: string | undefined): string | undefined {
	if (!song) return undefined;
	return SONG_AUDIO_MAP[normaliseSongKey(song)];
}
