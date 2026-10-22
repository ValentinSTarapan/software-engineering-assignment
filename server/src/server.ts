/**
 * File: server.ts
 * Author: Toby
 * AI: n/a
 */

import express, { type Express, type Request, type Response } from 'express';
import * as path from 'path';
import { appRouter } from './routes/router.ts';

export const APP: Express = express();
export const PORT = 3000;
export const ROOT_DIR = path.resolve('./');
export const CLIENT_ROOT_DIR = path.join(ROOT_DIR, 'client');
export const CLIENT_ASSETS_ROOT_DIR = path.join(CLIENT_ROOT_DIR, 'assets');
export const CLIENT_DIST_ROOT_DIR = path.join(CLIENT_ROOT_DIR, 'dist');
export const CLIENT_CSS_ROOT_DIR = path.join(CLIENT_DIST_ROOT_DIR, 'css');
export const CLIENT_JAVASCRIPT_ROOT_DIR = path.join(CLIENT_DIST_ROOT_DIR, 'js');

APP.get('/', appRouter);

APP.listen(PORT, () => {
	console.log(`App listening on port http://localhost:${PORT}/`);
});
