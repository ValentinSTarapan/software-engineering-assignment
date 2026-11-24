/**
 * File: server.ts
 * Author: Toby
 * AI: n/a
 */

import express, { type Express, type Request, type Response } from 'express';
import * as path from 'path';
// import { appRouter } from './routes/router.ts';
import { port, type MessageType } from 'group-4-shared';
import { time } from 'console';
import cors from 'cors';

export const APP: Express = express();
export const ROOT_DIR = path.resolve('./');
export const CLIENT_ROOT_DIR = path.join(ROOT_DIR, 'client');
export const CLIENT_ASSETS_ROOT_DIR = path.join(CLIENT_ROOT_DIR, 'assets');
export const CLIENT_DIST_ROOT_DIR = path.join(CLIENT_ROOT_DIR, 'dist');
export const CLIENT_CSS_ROOT_DIR = path.join(CLIENT_DIST_ROOT_DIR, 'css');
export const CLIENT_JAVASCRIPT_ROOT_DIR = path.join(CLIENT_DIST_ROOT_DIR, 'js');

APP.use(cors());

APP.post('/', (req, res) => {
	console.info(req.body);

	setTimeout(() => {
		const response: MessageType = {
			id: Date.now(),
			sender: 'freddie',
			text: 'Hello friend',
		};
		res.send(JSON.stringify(response));
	}, 3000);
});

APP.listen(port, () => {
	console.log(`App listening on port http://localhost:${port}/`);
});
