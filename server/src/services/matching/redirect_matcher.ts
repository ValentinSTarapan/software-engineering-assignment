/**
 * @file redirect_matcher.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and outline comment by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */
import type {ConversationDataInterface, TopicInterface} from "group-4-shared";
import {OFFENSIVE_WORDS} from "../../data/safety.ts";
import {OFFENSIVE_TOPIC_ID} from "../../data/topics/redirects.ts";
import {containsPhrase} from "./phrase_helpers.ts";
/**
 * Outline (replace with real JSDoc once written):
 * Pipeline stage 2. Finds swearing and redirect-level topics (whole words only). Sexuality must not be matched here. Rules still open (plan section 02).
 *
 * Requirements: R-CON-20, R-CON-21, R-CON-22
 * Plan: https://claude.ai/artifact/97eSTghc7cGGuaBVichvhX
 */
export function findRedirectMatch(message: string, data: ConversationDataInterface): string | undefined{
    if (containsOffensiveWord(message)){
        return OFFENSIVE_TOPIC_ID
    }

    const found = Object.entries(data.topics).find(([, topic]) => isRedirectTopicFor(message, topic));
    return found?.[0];
}

function containsOffensiveWord(message: string): boolean{
    return OFFENSIVE_WORDS.some(word => containsPhrase(message, word));
}

function isRedirectTopicFor(message: string, topic: TopicInterface): boolean{
    return topic.level === 'redirect' && topic.keywords.some(keyword => containsPhrase(message, keyword));
}
