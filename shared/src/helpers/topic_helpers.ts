
import type {ConversationDataInterface} from "../conversation_data_types.js";

export function topicExists(topicId: string, data: ConversationDataInterface): boolean {
    return Object.hasOwn(data.topics, topicId);
}
