/**
 * File: server.ts
 * Author: Toby
 * AI: n/a
 */

import express, { type Express, type Request, type Response } from 'express';
import * as path from 'path';
// import { appRouter } from './routes/router.ts';
import { port, type MessageType } from 'group-4-shared';
import cors from 'cors';

export const APP: Express = express();

APP.use(cors());
APP.use(express.json());

APP.post('/', (req: Request, res: Response) => {
	console.log(req.body);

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
