/**
 * @file json_validation.ts
 * @author Sorin Tarapan
 * ai: 0%
 */

import type { ResponseTreeType } from "../types/tree_types.ts";


export function parseResponseTree(jsonText: string): unknown {
    try {
        return JSON.parse(jsonText) as unknown;
    } catch (_) {
        return Error(`INVALID JSON: "${jsonText}"`);
    }
}

export function isResponseTree(value: unknown): value is ResponseTreeType {
    return typeof value === 'object'
        && value !== null
        && 'topics' in value
        && 'answer' in value;
}

export function normaliseText(text: string): string {
    return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}