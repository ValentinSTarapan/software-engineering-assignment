import {type ConversationDataInterface, ErrorRecord, findRepeatedValues, type ReplyInterface} from "group-4-shared";

export async function validateConversationData(data: ConversationDataInterface): Promise<ConversationDataInterface| ErrorRecord>{
    const problems: ReadonlyArray<string> = [
        ...checkTopicReplies(data),
        ...checkFallbackReplies(data),
    ];
    if (problems.length > 0){
        return new ErrorRecord(`Conversation data failed validation. ${problems.join('; ')}`);
    }
    return data;
}
function checkTopicReplies(data:ConversationDataInterface): ReadonlyArray<string>{
    return Object.entries(data.topics).flatMap(([topicId,topic]) => {
        return checkReplyList(topic.replies,topicId);
    })
}
function checkFallbackReplies(data:ConversationDataInterface): ReadonlyArray<string>{
    return checkReplyList(data.fallbacks,'fallback');
}
function findDuplicateReplyIds(replies: ReadonlyArray<ReplyInterface>, prefix:string): ReadonlyArray<string>{
    const duplicates = findRepeatedValues(replies.map(reply => reply.id));
    return duplicates.map(replyId => `${prefix}: reply id '${replyId}' is used more than once`);
}
function checkReplyList(replies: ReadonlyArray<ReplyInterface>, prefix:string): ReadonlyArray<string>{
    if (replies.length === 0) return [`${prefix}: has no replies`]

    return [
        ...findDuplicateReplyIds(replies,prefix),
        ...replies.flatMap(reply => [...checkReplyId(reply.id,prefix), ...checkReplyParts(reply)]),
    ];
}
function checkReplyId(replyId:string,prefix:string):ReadonlyArray<string>{
    const pattern = new RegExp(`^${prefix}\\.\\d+$`);
    return (pattern.test(replyId) ? [] : [`reply '${replyId}': id should look like '${prefix}.<number>'` ])
}
function checkReplyParts(reply:ReplyInterface):ReadonlyArray<string>{
    if (reply.parts.length === 0){
        return [`${reply.id} has no parts`];
    }
    if (reply.parts.some(part => part.trim().length === 0)){
        return [`${reply.id} has an empty part.`]
    }
    return [];
}
