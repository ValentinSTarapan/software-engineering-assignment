/**
 * @file reply_builder.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton, JSDoc and formatting by Claude (Anthropic, Claude Opus 5.5);  all code written by Dan Ball
 *
 * Turns a match result into the messages Freddie sends back. Answer options, follow-up prompts and
 * info notes are not attached yet: they wait on the client sending lastTopicId and seenTopicIds.
 *
 * Requirements: R-CON-10, R-CON-11, R-CON-24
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
 * Builds the response for a match result: the safety message, one of the topic's replies, or a
 * fallback reply. A topic id missing from the data gets a fallback instead of crashing; matchers
 * only return real ids, so this is a safeguard.
 *
 * Side Effects: random choice, reads the clock (Date.now) for message IDs.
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
            return {messages: createReplyMessages(reply, result.topicId)};
        }
        case 'fallback':
            return {messages: buildFallbackMessages(data, request)};
    }
}

/**
 * Picks a fallback reply and turns it into messages with no topic.
 *
 * Side Effects: random choice, reads the clock (Date.now) for message IDs.
 *
 * How to use:
 * return {messages: buildFallbackMessages(data, request)};
 */
function buildFallbackMessages(
    data: ConversationDataInterface,
    request: ChatRequestInterface
): ReadonlyArray<MessageType> {
    const reply = pickReply(data.fallbacks, request.recentReplyIds);
    return createReplyMessages(reply, undefined);
}

/**
 * Picks one reply variant, avoiding any in recentReplyIds. If every variant was used recently,
 * picks from the full list instead. The pick is random rather than "first unused", because the
 * client does not send recentReplyIds yet and "first" would give the same reply every time.
 *
 * Side Effects: random choice.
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
 * Turns one reply into one Freddie message per part. Every bubble shares the topicId and the
 * reply's id as replyId. topicId is undefined for fallbacks.
 *
 * Side Effects: reads the clock (Date.now) for message IDs.
 *
 * How to use:
 * const messages = createReplyMessages(reply, 'hello');
 */
function createReplyMessages(
    reply: ReplyInterface,
    topicId: string | undefined
): ReadonlyArray<MessageType> {
    return reply.parts.map((part, index) => ({
        id: Date.now() + index,
        text: part,
        sender: 'freddie',
        topicId,
        replyId: reply.id
    }));
}

/**
 * Returns the fixed safety message as a single info message.
 *
 * Side Effects: reads the clock (Date.now) for the message ID.
 *
 * How to use:
 * return {messages: createSafetyMessages()};
 */
function createSafetyMessages(): ReadonlyArray<MessageType> {
    return [{id: Date.now(), text: SAFETY_MESSAGE, sender: 'info'}];
}
