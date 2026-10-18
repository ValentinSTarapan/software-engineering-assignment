/**
 * File: root.ts
 * Author: Toby
 * AI: n/a
 *
 * Side Effects:
 * - Sends HTTP response back to client
 *
 * How to use:
 * app.get('/', root);
 */
import { Router, type Request, type Response } from 'express';
import * as server from '../server.js';
import * as path from 'path';
import { readFileContent } from '../helpers/files.ts';

export const rootRouter: Router = Router();

export async function handleRootRequest(request: Request, response: Response): Promise<void> {
	const indexFilePath = path.join(server.CLIENT_ROOT_DIR, 'index.html');

	const responseBody = await readFileContent(indexFilePath);

	if (responseBody instanceof Error) {
		response.statusCode = 404;
		response.send('No index.html found');
		return;
	}

	response.send(responseBody);
}

rootRouter.get('/', handleRootRequest);
rootRouter.get('/index.html', handleRootRequest);
