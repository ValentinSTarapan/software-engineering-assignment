/**
 * @file tree_types.ts
 * @author Sorin Tarapan
 * ai: 20% (Assisted) - JSDoc comments drafted with Claude and reviewed by the author; no AI-written logic
 * 
 * IMPORTANT: THIS FILE IS TEMPORARY AND WILL BE REMOVED IN THE FUTURE. IT IS ONLY USED FOR TYPE CHECKING DURING DEVELOPMENT.
 */

/**
 * A single answer Freddie can give for a topic.
 *
 * @property text - The reply text shown to the user.
 * @property mediaType - The kind of media attached to the reply, or 'none'.
 * @property media - Location of the attached media; unused when mediaType is 'none'.
 */
export interface AnswerType { 
    readonly text: string;
    readonly mediaType: 'sound' | 'image' | 'none';
    readonly media: string }

/**
 * Shape of the responses file (server/data/responses.json).
 *
 * @property topics - Maps each topic key to the trigger phrases that select it.
 * @property answer - Maps each topic key to the answer Freddie gives for it.
 */
export interface ResponseTreeType {
  readonly topics: Readonly<Record<string, ReadonlyArray<string>>>;
  readonly answer: Readonly<Record<string, AnswerType>>;
}