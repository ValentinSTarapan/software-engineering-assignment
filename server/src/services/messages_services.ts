/**
 * @file messages_services.ts
 * @author Sorin Tarapan
 * ai: 25% (Majorly assisted) - JSDoc comments drafted with Claude and reviewed by the author; no AI-written logic
 */

import { replyWaitTime, type FreddieMessageResponse, type MessageType } from 'group-4-shared';
import { fileURLToPath } from 'node:url';
import { type ResponseTreeType } from '../types/tree_types.ts';

import { readFileContent } from '../helpers/files.ts';
import { generateFallbackMessage } from '../helpers/fallback_message.ts';
import { normaliseText , parseResponseTree, isResponseTree} from '../helpers/json_validation.ts';

/**
 * Absolute path to the JSON file holding Freddie's response tree
 * (server/data/responses.json), resolved relative to this module.
 */
const RESPONSES_FILE_PATH = fileURLToPath(new URL('../../data/responses.json', import.meta.url));

/**
 * Generates Freddie's reply to a user message by matching it against the
 * topics in the response tree file.
 *
 * The reply is delayed by `replyWaitTime` to simulate Freddie typing. If the
 * responses file cannot be read, is not valid JSON, has an invalid structure,
 * or no topic matches, a fallback message is returned instead.
 *
 * Side Effects:
 * - Waits `replyWaitTime` milliseconds before responding
 * - Reads server/data/responses.json from the filesystem
 * - Logs errors to the console with `console.error`
 *
 * How to use:
 * const reply = await generateResponseMessage([{ id: Date.now(), text: 'Hello', sender: 'user' }]);
 *
 * @param userMessage - Array whose first element is the message sent by the user.
 * @returns A promise resolving to an array containing a single Freddie message.
 */
export async function generateResponseMessage(userMessage: Array<MessageType>): Promise<Array<MessageType>> {
    
    await responseWait(replyWaitTime);

    const responses : string | Error = await readFileContent(RESPONSES_FILE_PATH);
    if (responses instanceof Error) {
        console.error(responses.message);
        return generateFallbackMessage();
    }

    const parsedResponses : unknown = parseResponseTree(responses);
    if (parsedResponses instanceof Error) {
        console.error(parsedResponses.message);
        return generateFallbackMessage();
    }

    if (!isResponseTree(parsedResponses)) {
        console.error(`File: "${RESPONSES_FILE_PATH}" contains invalid response tree structure`);
        return generateFallbackMessage();
    }

    const matchingTopic : string | Error = await findMatchingTopic(userMessage, parsedResponses.topics);
    if (matchingTopic instanceof Error) {
        console.error(matchingTopic.message);
        return generateFallbackMessage();
    }

    
    return [{
        id: Date.now(),
        text: parsedResponses.answer[matchingTopic].text,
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
 * @param milliseconds - How long to wait before the promise resolves.
 * @returns A promise that resolves once the delay has passed.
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
 * const topic = await findMatchingTopic(userMessage, responseTree.topics);
 * if (topic instanceof Error) { ... }
 *
 * @param userMessage - Array whose first element is the message sent by the user.
 * @param topic - Map of topic keys to their trigger phrases.
 * @returns The matching topic key, or an `Error` if no topic matches.
 */
async function findMatchingTopic(
    userMessage: Array<MessageType>,
    topic: ResponseTreeType['topics']
): Promise<string | Error> {
    const normalisedUserMessage = normaliseText(userMessage[0].text);
    for (const [topicKey, topicValues] of Object.entries(topic)) {
        if (topicValues.some(value => normaliseText(value) === normalisedUserMessage)) {
            return topicKey;
        }
    }


    return Error(`No matching response found for message: "${userMessage[0].text}"`);
}