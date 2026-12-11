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
    TopicInterface
} from "group-4-shared";
import type {MatchResultType} from "./matching/match_pipeline.ts";
import {SAFETY_MESSAGE} from "../data/safety.ts";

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
    request: ChatRequestInterface
): Promise<ChatResponseInterface> {
    switch (result.kind) {
        case 'safety':
            return {messages: createSafetyMessages()};
        case 'topic': {
            const topic: TopicInterface | undefined = data.topics[result.topicId];
            if (topic === undefined) return {messages: buildFallbackMessages(data, request)};
            const reply = pickReply(topic.replies, request.recentReplyIds);
            return {messages: createReplyMessages(reply, result.topicId, topic.options?.map(option => option.label))};
        }
        case 'fallback':
            return {messages: buildFallbackMessages(data, request)};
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
    request: ChatRequestInterface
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
function pickReply(
    replies: ReadonlyArray<ReplyInterface>,
    recentReplyIds: ReadonlyArray<string>
): ReplyInterface {
    const unused = replies.filter(reply => !recentReplyIds.includes(reply.id));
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
    options: ReadonlyArray<string> | undefined
): ReadonlyArray<MessageType> {
    return reply.parts.map((part, index) => ({
        id: Date.now() + index,
        text: part,
        sender: 'freddie',
        topicId,
        replyId: reply.id,
        options: index === (reply.parts.length - 1) ? options : undefined
    }));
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
    return [{id: Date.now(), text: SAFETY_MESSAGE, sender: 'info'}];
}
