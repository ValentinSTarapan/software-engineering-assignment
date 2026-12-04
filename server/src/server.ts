/**
 * @file: server.ts
 * @author: Toby
 * AI: 0%
 */

import express, { type Express, type Request, type Response } from 'express';
import * as path from 'path';
// import { appRouter } from './routes/router.ts';
import { PORT, type MessageType } from 'group-4-shared';
import cors from 'cors';

export const APP: Express = express();

APP.use(cors());
APP.use(express.json());

APP.post('/', (req: Request, res: Response) => {
	console.log(req.body);

	setTimeout(() => {
		const response: MessageType = {
			id: Date.now(),
			text: 'Hello friend',
			sender: 'freddie',
		};

		//Log freddie's response to the console and send it back to the client
		console.log(response);
		res.send(JSON.stringify(response));
	}, 3000);
});


APP.listen(PORT, () => {
	console.log(`App listening on port http://localhost:${PORT}/`);
});
