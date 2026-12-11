/**
 * @file tree_types.ts
 * @author Sorin Tarapan
 * @AI: 20% - JSDocs drafted with Claude and reviewed by the author; no AI-written logic
 * 
 * IMPORTANT: THIS FILE IS TEMPORARY AND WILL BE REMOVED IN THE FUTURE. IT IS ONLY USED FOR TYPE CHECKING DURING DEVELOPMENT.
 */

/**
 * A single answer Freddie can give for a topic.
 * @author Sorin Tarapan
 * @interface AnswerType
 * @property {string} text - The reply text shown to the user.
 * @property {'sound' | 'image' | 'none'} mediaType - The kind of media attached to the reply, or 'none'.
 * @property {string} media - Location of the attached media; unused when mediaType is 'none'.
 */
export interface AnswerType { 
    readonly text: string;
    readonly mediaType: 'sound' | 'image' | 'none';
    readonly media: string }

/**
 * Shape of the responses file (server/data/responses.json).
 * @author Sorin Tarapan
 * @interface ResponseTreeType
 * @property {Readonly<Record<string, ReadonlyArray<string>>>} topics - Maps each topic key to the trigger phrases that select it.
 * @property {Readonly<Record<string, AnswerType>>} answer - Maps each topic key to the answer Freddie gives for it.
 */
export interface ResponseTreeType {
  readonly topics: Readonly<Record<string, ReadonlyArray<string>>>;
  readonly answer: Readonly<Record<string, AnswerType>>;
}