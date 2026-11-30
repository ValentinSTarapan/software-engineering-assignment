/**
 * @file server.ts
 * @author Toby Gore
 * @ai: 0%
 */

import express, { type Express, type Request, type Response } from 'express';
import { APIRoutes, PORT, type MessageType } from 'group-4-shared';
import cors from 'cors';
import { MESSAGES_ROUTER } from './routes/messages_routes.ts';

export const APP: Express = express();

APP.use(cors());
APP.use(express.json());

APP.use(APIRoutes.SEND_MESSAGE, MESSAGES_ROUTER);


APP.listen(PORT, () => {
	console.log(`App listening on port http://localhost:${PORT}/`);
});
