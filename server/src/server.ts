/**
 * @file: server.ts
 * @author: Toby
 * AI: 0%
 */

import express, { type Express, type Request, type Response } from 'express';
import * as path from 'path';
import { setRoutes } from './routes/messages_routes.ts';

export const APP: Express = express();
export const PORT = 3000;
import cors from 'cors';

APP.use(cors());

setRoutes(APP);

APP.listen(PORT, () => {
	console.log(`App listening on port http://localhost:${PORT}/`);
});
