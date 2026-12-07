/**
 * @file messages_services.ts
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
    
    const responses : FreddieMessageResponse['topics'] = freddieDataBase.topics;

    const matchingTopic : keyof FreddieMessageResponse['answer'] | Error =
        await findMatchingTopic<keyof FreddieMessageResponse['answer']>(userMessage, responses);
    if (matchingTopic instanceof Error) {
        console.error(matchingTopic.message);
        return generateFallbackMessage();
    }

    await responseWait(replyWaitTime);
    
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