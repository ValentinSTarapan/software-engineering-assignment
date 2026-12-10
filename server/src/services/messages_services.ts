/**
 * @file messages_services.ts
 * @author Sorin Tarapan, Dan Ball
 * AI: 1% - 20% (Assisted) - outline, JSDoc and formatting by Claude (Anthropic, Claude Opus 5.5); all code written by Sorin Tarapan and Dan Ball
 *
 * Generates Freddie's reply to a user message: loads the conversation data once at startup, then
 * runs each message through the matching pipeline and the reply builder.
 *
 * Requirements: R-CON-10, R-SEC-4
 */

import { type MessageType, type ChatRequestInterface, type ConversationDataInterface } from 'group-4-shared';
import { ErrorRecord } from 'group-4-shared';
import { matchMessage } from './matching/match_pipeline.ts';
import { buildReply } from './reply_builder.ts';
import { validateConversationData } from './conversation_data_validator.ts';
import { createConversationData, TOPIC_FILES } from '../data/conversation_data.ts';
import { CONVERSATION_META } from '../data/meta.ts';

/**
 * Builds and validates the conversation data at startup. If building or validation returns an
 * `ErrorRecord`, logs the error and falls back to metadata with an empty `topics` map so Freddie
 * still responds using fallbacks instead of crashing (R-SEC-4).
 *
 * @returns {Promise<ConversationDataInterface>} Ready conversation data or fallback-only data.
 *
 * Side Effects: Logs to `console.error` when conversation creation or validation fails.
 *
 * How to use:
 * const CONVERSATION_DATA: ConversationDataInterface = await loadConversationData();
 */
async function loadConversationData(): Promise<ConversationDataInterface> {
	const data = await createConversationData(CONVERSATION_META, TOPIC_FILES);
	if (data instanceof ErrorRecord) {
		console.error(data.message);
		return { ...CONVERSATION_META, topics: {} };
	}
	const validated = await validateConversationData(data);
	if (validated instanceof ErrorRecord) {
		console.error(validated.message);
		return { ...CONVERSATION_META, topics: {} };
	}
	return validated;
}

/**
 * Conversation data initialized once at module load time for the lifetime of the server process.
 */
const CONVERSATION_DATA: ConversationDataInterface = await loadConversationData();

/**
 * Generates Freddie's reply messages for the first message in `userMessage`. Currently constructs a
 * `ChatRequestInterface` with empty history context (`lastTopicId: null`, `recentReplyIds: []`,
 * `seenTopicIds: []`), matches the message, waits 1000ms for non-safety replies, and builds the
 * response messages.
 *
 * @param {Array<MessageType>} userMessage - Incoming message list whose first item is processed.
 * @returns {Promise<Array<MessageType>>} Array of response `MessageType` objects to send back.
 *
 * Side Effects: Waits 1 second via `setTimeout` unless the match is `'safety'`; triggers random reply
 * selection and `Date.now()` message IDs in `buildReply`.
 *
 * How to use:
 * const responseMessages: Array<MessageType> = await generateResponseMessage([userMessage]);
 */
export async function generateResponseMessage(
	input: ChatRequestInterface | Array<MessageType>,
): Promise<Array<MessageType>> {
	const request: ChatRequestInterface = Array.isArray(input)
		? { message: input[0], lastTopicId: null, recentReplyIds: [], seenTopicIds: [] }
		: {
				message: input.message,
				lastTopicId: input.lastTopicId ?? null,
				recentReplyIds: input.recentReplyIds ?? [],
				seenTopicIds: input.seenTopicIds ?? [],
			};

	const result = await matchMessage(request, CONVERSATION_DATA);
	if (result.kind !== 'safety') await responseWait(1000);
	const response = await buildReply(result, CONVERSATION_DATA, request);
	return [...response.messages];
}

/**
 * Pauses execution for the specified duration in milliseconds.
 *
 * @param {number} milliseconds - Delay duration before resolving.
 * @returns {Promise<void>} Resolves after the timer completes.
 *
 * Side Effects: Starts a `setTimeout` timer.
 *
 * How to use:
 * await responseWait(1000);
 */
function responseWait(milliseconds: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
