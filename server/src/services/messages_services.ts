/**
 * @file messages_services.ts
 * @author Sorin Tarapan
 * ai: 25%
 */

import { replyWaitTime, type MessageType } from 'group-4-shared';
import { fileURLToPath } from 'node:url';
import { type ResponseTreeType } from '../types/tree_types.ts';

//Helpers
import { readFileContent } from '../helpers/files.ts';
import { generateFallbackMessage } from '../helpers/fallback_message.ts';
import { parseResponseTree, isResponseTree, normaliseText } from '../helpers/json_validation.ts';

const RESPONSES_FILE_PATH = fileURLToPath(new URL('../../data/responses.json', import.meta.url));


export async function generateResponseMessage(userMessage: Array<MessageType>): Promise<Array<MessageType>> {
    
    await responseWait(replyWaitTime); //Timer to simulate a delay in response

    // Normalise the user message matching
    userMessage[0].text = normaliseText(userMessage[0].text);

    // Read the responses from the JSON file and throw an error if the file does not exist or cannot be read + default response in case of an error
    const responses : string | Error = await readFileContent(RESPONSES_FILE_PATH);
    if (responses instanceof Error) {
        console.error(responses.message);
        return generateFallbackMessage();
    }

    // Parse the JSON responses and throw an error if the JSON is invalid + default response in case of an error
    const parsedResponses : unknown = parseResponseTree(responses);
    if (parsedResponses instanceof Error) {
        console.error(parsedResponses.message);
        return generateFallbackMessage();
    }

    // if (!isResponseTree(parsedResponses)) {
    //     console.error(`File: "${RESPONSES_FILE_PATH}" contains invalid response tree structure`);
    //     return generateFallbackMessage();
    // }
    
    const matchingTopic : string | Error = await findMatchingTopic(userMessage, parsedResponses.topics);
    if (matchingTopic instanceof Error) {
        console.error(matchingTopic.message);
        return generateFallbackMessage();
    }

    
    return [{
        id: Date.now(),
        text: parsedResponses.answer[matchingTopic].text,
        sender: 'freddie',
    }]; // Return the response message as an array of MessageType
}

function responseWait(milliseconds: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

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