/**
 * File: css.ts
 * Author: Toby
 * AI: n/a
 *
 * Side Effects:
 * - Sends CSS response back to client
 *
 * How to use:
 * app.get('/css/:file', handleCssRequest);
 */
import { type Request, type Response } from 'express';
import * as path from 'path';
import * as server from '../server.js';
import { readFileContent } from '../helpers/files.ts';

export async function handleCssRequest(request: Request, response: Response): Promise<void> {
	const file = request.params.file;

	if (typeof file !== 'string') {
		response.statusCode = 404;
		response.send('');
		return;
	}

	const filePath = path.join(server.CLIENT_CSS_ROOT_DIR, file);

	if (readFileContent(filePath) instanceof Error) {
		response.statusCode = 404;
		response.send('');
		return;
	}

	response.sendFile(filePath);
}
