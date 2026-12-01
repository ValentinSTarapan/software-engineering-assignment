/**
 * @file messages_services.ts
 * @author Sorin Tarapan
 * ai: 5%
 */

import { replyWaitTime type MessageType } from 'group-4-shared';

export async function generateResponseMessage(userMessage: Array<MessageType>): Promise<Array<MessageType>> {
    
    await responseWait(replyWaitTime); //Timer to simulate a delay in response

    //Actual logic to generate a response message here. For now, we will just return a static response message.

    return [{
        id: Date.now(),
        text: 'Hello friend',
        sender: 'freddie',
    }];

}

function responseWait(milliseconds: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
}