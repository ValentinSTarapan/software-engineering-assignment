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
export async function generateResponseMessage(userMessage: Array<MessageType>): Promise<Array<MessageType>> {
    const message = userMessage[0];
    const request: ChatRequestInterface = {message, lastTopicId: null, recentReplyIds: [], seenTopicIds: []};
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
 * @author Sorin Tarapan
 * @AI: 25% - JSDocs drafted with Claude and reviewed by the author; no AI-written logic
 */

import { replyWaitTime, type MessageType, freddieDataBase, type FreddieMessageResponse } from 'group-4-shared';

//HELPERS
import { generateFallbackMessage } from '../helpers/fallback_message.ts';
import { normaliseText } from '../helpers/json_validation.ts';

/**
 * Generates Freddie's reply to a user message by matching it against the
 * topics in the shared Freddie database (`freddieDataBase`).
 *
 * If a topic matches, the reply is delayed by `replyWaitTime` to simulate
 * Freddie typing, then the first answer for that topic is returned. If no
 * topic matches, a fallback message is returned straight away.
 *
 * Side Effects:
 * - Waits `replyWaitTime` milliseconds before responding when a topic matches
 * - Logs an error to the console with `console.error` when no topic matches
 *
 * How to use:
 * const reply = await generateResponseMessage([{ id: Date.now(), text: 'Hello', sender: 'user' }]);
 *
 * @author Sorin Tarapan
 * @param {Array<MessageType>} userMessage - Array whose first element is the message sent by the user.
 * @returns {Promise<Array<MessageType>>} Resolves to an array containing a single Freddie message.
 * @export
 */
export async function generateResponseMessage(userMessage: Array<MessageType>): Promise<Array<MessageType>> {
    
    await responseWait(replyWaitTime);

    const responses : FreddieMessageResponse['topics'] = freddieDataBase.topics;

    const matchingTopic : keyof FreddieMessageResponse['answer'] | Error =
        await findMatchingTopic<keyof FreddieMessageResponse['answer']>(userMessage, responses);
    if (matchingTopic instanceof Error) {
        console.error(matchingTopic.message);
        return generateFallbackMessage();
    }
    
    return [{
        id: Date.now(),
        text: freddieDataBase.answer[matchingTopic][0].text,
        sender: 'freddie',
    }];
}

/**
 * Pauses execution for the given number of milliseconds.
 *
 * Side Effects:
 * - Schedules a timer with `setTimeout`
 *
 * How to use:
 * await responseWait(3000);
 *
 * @author Sorin Tarapan
 * @param {number} milliseconds - How long to wait before the promise resolves.
 * @returns {Promise<void>} Resolves once the delay has passed.
 */
function responseWait(milliseconds: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

/**
 * Finds the topic whose trigger phrases match the user's message, comparing
 * both in their normalised form.
 *
 * Side Effects:
 * - None
 *
 * How to use:
 * const topic = await findMatchingTopic<keyof FreddieMessageResponse['answer']>(userMessage, freddieDataBase.topics);
 * if (topic instanceof Error) { ... }
 *
 * @author Sorin Tarapan
 * @template {string} Topic - Union of the topic keys in `topic`, so the result can be used to look up answers.
 * @param {Array<MessageType>} userMessage - Array whose first element is the message sent by the user.
 * @param {Readonly<Record<Topic, ReadonlyArray<string>>>} topic - Map of topic keys to their trigger phrases.
 * @returns {Promise<Topic | Error>} Resolves to the matching topic key, or an `Error` if no topic matches.
 */
async function findMatchingTopic<Topic extends string>(
    userMessage: Array<MessageType>,
    topic: Readonly<Record<Topic, ReadonlyArray<string>>>
): Promise<Topic | Error> {
    const normalisedUserMessage = normaliseText(userMessage[0].text);

    for (const topicKey of Object.keys(topic) as Topic[]) {
        if (topic[topicKey].some(
            value => normaliseText(value) === normalisedUserMessage
        )) {
            return topicKey;
        }
    }

    return new Error(`No matching response found for message: "${userMessage[0].text}"`);
}
