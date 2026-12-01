/**
 * @file tree_types.ts
 * @author Sorin Tarapan
 * ai: 0%
 * 
 * IMPORTANT: THIS FILE IS TEMPORARY AND WILL BE REMOVED IN THE FUTURE. IT IS ONLY USED FOR TYPE CHECKING DURING DEVELOPMENT.
 */


interface AnswerInterface { 
    readonly text: string;
    readonly mediaType: 'sound' | 'image' | 'none';
    readonly media: string }

interface ResponseTreeInterface {
  readonly topics: Readonly<Record<string, ReadonlyArray<string>>>;
  readonly answer: Readonly<Record<string, AnswerInterface>>;
}