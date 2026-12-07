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

import {type MessageType, type ChatRequestInterface, type ConversationDataInterface} from 'group-4-shared';
import {ErrorRecord} from "group-4-shared";
import {matchMessage} from "./matching/match_pipeline.ts";
import {buildReply} from "./reply_builder.ts";
import {validateConversationData} from "./conversation_data_validator.ts";
import {createConversationData, TOPIC_FILES} from "../data/conversation_data.ts";
import {CONVERSATION_META} from "../data/meta.ts";

/**
 * Builds and validates the conversation data. If either step fails, logs the problem and returns
 * data with no topics, so Freddie runs on fallbacks only instead of crashing (R-SEC-4).
 *
 * Side Effects: logs to the console (console.error) if the data fails to build or validate.
 *
 * How to use:
 * const CONVERSATION_DATA: ConversationDataInterface = await loadConversationData();
 */
async function loadConversationData(): Promise<ConversationDataInterface> {
    const data = await createConversationData(CONVERSATION_META, TOPIC_FILES);
    if (data instanceof ErrorRecord) {
        console.error(data.message);
        return {...CONVERSATION_META, topics: {}};
    }
    const validated = await validateConversationData(data);
    if (validated instanceof ErrorRecord) {
        console.error(validated.message);
        return {...CONVERSATION_META, topics: {}};
    }
    return validated;
}

/**
 * The conversation data, loaded once when the server starts.
 */
const CONVERSATION_DATA: ConversationDataInterface = await loadConversationData();

/**
 * Generates Freddie's reply to the first message in the list. The client does not send chat
 * context yet, so the request is built with no last topic and no recent replies or seen topics.
 * Waits one second before replying to simulate typing, except for the safety message.
 *
 * Side Effects: waits 1 second (setTimeout) unless the message is a safety concern; random choice
 * and reads the clock (Date.now) through the reply builder.
 *
 * How to use:
 * const responseMessages: Array<MessageType> = await generateResponseMessage([userMessage]);
 */
export async function generateResponseMessage(userMessage: Array<MessageType>): Promise<Array<MessageType>> {
    const message = userMessage[0];
    const request: ChatRequestInterface = {message, lastTopicId: null, recentReplyIds: [], seenTopicIds: []};
    const result = await matchMessage(request, CONVERSATION_DATA);
    if (result.kind !== 'safety') await responseWait(1000);
    const response = await buildReply(result, CONVERSATION_DATA, request);
    return [...response.messages];
}

/**
 * Waits for the given number of milliseconds.
 *
 * Side Effects: starts a timer (setTimeout).
 *
 * How to use:
 * await responseWait(1000);
 */
function responseWait(milliseconds: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
