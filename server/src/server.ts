/**
 * File: server.ts
 * Author: Toby
 * AI: n/a
 */

import express, { type Express, type Request, type Response } from 'express';
import * as path from 'path';

export const APP: Express = express();
export const PORT = 3000;
import cors from 'cors';

APP.use(cors());
APP.listen(PORT, () => {
	console.log(`App listening on port http://localhost:${PORT}/`);
});
