import {type ConversationDataInterface, ErrorRecord, findRepeatedValues, type ReplyInterface, type TopicInterface} from "group-4-shared";

export async function validateConversationData(data: ConversationDataInterface): Promise<ConversationDataInterface| ErrorRecord>{
    const problems: ReadonlyArray<string> = [
        ...checkTopicReplies(data),
        ...checkFallbackReplies(data),
        ...checkStarterTargets(data),
        ...checkTopicReferences(data),
        ...checkOptionCounts(data),
        ...findSharedKeywords(data,),
        ...checkStarterPrompts(data),
        ...checkFollowUpPrompts(data),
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
function topicExists(topicId:string, data:ConversationDataInterface): boolean{
    return Object.hasOwn(data.topics, topicId);
}
function checkStarterTargets(data:ConversationDataInterface): ReadonlyArray<string>{
    return data.starters.flatMap(starterId =>
        topicExists(starterId,data) ? [] : [`starter ${starterId}: no topic with that id`]);
}
function checkTopicReferences(data:ConversationDataInterface): ReadonlyArray<string>{
    return Object.entries(data.topics).flatMap(([topicId,topic]) => [
        ...checkOptionTargets(topicId,topic,data),
        ...checkFollowUpTargets(topicId,topic,data),
    ]);
}
function checkOptionTargets(topicId:string, topic:TopicInterface, data:ConversationDataInterface): ReadonlyArray<string>{
    return (topic.options ?? []).flatMap(option =>
        topicExists(option.next,data) ? [] : [`${topicId}: option ${option.label} points to missing topic ${option.next}`]);
}
function checkFollowUpTargets(topicId:string, topic:TopicInterface, data:ConversationDataInterface): ReadonlyArray<string>{
    return (topic.followUps ?? []).flatMap(followUpId =>
        topicExists(followUpId,data) ? [] : [`${topicId}: follow-up ${followUpId} points to missing topic`]);
}
function checkOptionCounts(data:ConversationDataInterface):ReadonlyArray<string>{
    return Object.entries(data.topics).flatMap(([topicId, topic] )=>
    {
        const count = topic.options?.length;
        if (count === undefined) return [];
        if (count >= 2 && count <= 4) return [];
        return [`topic ${topicId} has ${count} options. Needs 2-4 options.`];
    });

}
function findSharedKeywords(data:ConversationDataInterface): ReadonlyArray<string>{
    const topicKeywords = Object.entries(data.topics).map(([topicId, topic]) => ({
        topicId,
        keywords: Array.from(new Set(topic.keywords.map(keyword => keyword.trim().toLowerCase())))
    }));
    const sharedKeywords = findRepeatedValues(topicKeywords.flatMap(entry => entry.keywords));

    return sharedKeywords.map(keyword => {
        const owners = topicKeywords
            .filter(entry => entry.keywords.includes(keyword))
            .map(entry => entry.topicId);
        return `keyword '${keyword}' is shared by topics: ${owners.join(', ')}`;
    });
}function checkTargetHasPrompt(targetId:string, source:string, data:ConversationDataInterface): ReadonlyArray<string>{
    if (!topicExists(targetId,data)) return [];
    const prompt = data.topics[targetId]?.prompt;
    if (prompt !== undefined && prompt.trim().length > 0) return [];
    return [`${source} points to topic ${targetId}, which has no prompt`];
}
function checkStarterPrompts(data:ConversationDataInterface): ReadonlyArray<string>{
    return data.starters.flatMap(starterId => checkTargetHasPrompt(starterId,'starter',data));
}
function checkFollowUpPrompts(data:ConversationDataInterface): ReadonlyArray<string>{
    return Object.entries(data.topics).flatMap(([topicId,topic]) =>
        (topic.followUps ?? []).flatMap(followUpId =>
            checkTargetHasPrompt(followUpId,`topic '${topicId}' follow-up`,data)));
}
