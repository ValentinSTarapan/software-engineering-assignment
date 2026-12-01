/**
 * @file messages_services.ts
 * @author Sorin Tarapan
 * ai: 5%
 */

import { replyWaitTime, type MessageType } from 'group-4-shared';
import { fileURLToPath } from 'node:url';
import { type ResponseTreeType } from '../types/tree_types.ts';

//Helpers
import { readFileContent } from '../helpers/files.ts';
import { generateFallbackMessage } from '../helpers/fallback_message.ts';

const RESPONSES_FILE_PATH = fileURLToPath(new URL('../../data/responses.json', import.meta.url));


export async function generateResponseMessage(userMessage: Array<MessageType>): Promise<Array<MessageType>> {
    
    await responseWait(replyWaitTime); //Timer to simulate a delay in response

    // Convert the user message to lowercase for case-insensitive matching
    userMessage.forEach((msg) => {
        msg.text = normaliseText(msg.text);
    });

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

    if (!isResponseTree(parsedResponses)) {
        console.error(`File: "${RESPONSES_FILE_PATH}" contains invalid response tree structure`);
        return generateFallbackMessage();
    }
    
    
    return generateFallbackMessage(); // Default response if no matching response is found

}

function responseWait(milliseconds: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function isResponseTree(value: unknown): value is ResponseTreeType {
    return typeof value === 'object'
        && value !== null
        && 'topics' in value
        && 'answer' in value;
}

function parseResponseTree(jsonText: string): unknown {
    try {
        return JSON.parse(jsonText) as unknown;
    } catch (_) {
        return Error(`File: "${RESPONSES_FILE_PATH}" contains invalid JSON`);
    }
}

async function findMatchingResponse(userMessage: Array<MessageType>,
    responseTree: ResponseTreeType)
    : Promise<Array<MessageType> | null> {
        
        return null; // Placeholder implementation, to be replaced with actual logic for finding a matching response
}

function normaliseText(text: string): string {
    return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function findMatchingResponse(
    userMessage: Array<MessageType>,
    topic: ResponseTreeType['topics']
): Promise<Array<MessageType> | null> {
    const normalisedUserMessage = normaliseText(userMessage[0].text);
    return null; // Placeholder implementation, to be replaced with actual logic for finding a matching response
}