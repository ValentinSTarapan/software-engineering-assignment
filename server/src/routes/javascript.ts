/**
 * File: javascript.ts
 * Author: Toby
 * AI: n/a
 *
 * Side Effects:
 * - Sends Javascript response back to client
 *
 * How to use:
 * app.get('/js/:file', handleJavascriptRequest);
 */
import { type Request, type Response } from 'express';
import * as path from 'path';
import * as server from '../server.js';
import { readFileContent } from '../helpers/files.ts';

export async function handleJavascriptRequest(request: Request, response: Response): Promise<void> {
	const file = request.params.file;

	if (typeof file !== 'string') {
		response.statusCode = 404;
		response.send('');
		return;
	}

	const filePath = path.join(server.CLIENT_JAVASCRIPT_ROOT_DIR, file);

	if (readFileContent(filePath) instanceof Error) {
		response.statusCode = 404;
		response.send('');
		return;
	}

	response.sendFile(filePath);
}
