/**
 * @file error_record.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - JSDoc by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */

/**
 * A failure returned in place of a result, since the team's rules say functions return errors
 * rather than throw them. Callers check for it with instanceof.
 *
 * Side Effects: None.
 *
 * How to use:
 * return new ErrorRecord('Duplicates detected. hello');
 * if (result instanceof ErrorRecord) { ... }
 */
export class ErrorRecord {
    public readonly message: string;
    constructor(message: string) {
        this.message = message;
    }


}