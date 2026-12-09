/**
 * @file error_record.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - JSDoc by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */

/**
 * Represents a structured error result returned instead of throwing an exception, following the
 * project's return-error convention so callers can check `result instanceof ErrorRecord`.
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
