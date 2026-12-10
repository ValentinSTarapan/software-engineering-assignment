/**
 * @file server.ts
 * @author Toby Gore
 * @ai: 0%
 */

import express, { type Express } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { APIRoutes, PORT } from 'group-4-shared';
import cors from 'cors';
import { MESSAGES_ROUTER } from './routes/messages_routes.ts';
import { HEALTH_ROUTER } from './routes/health_router.ts';

export const APP: Express = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.resolve(__dirname, '../public');

APP.use(cors());
APP.use(express.json());

APP.use(express.static(PUBLIC_DIR));

APP.use(APIRoutes.SEND_MESSAGE, MESSAGES_ROUTER);
APP.use(APIRoutes.HEALTH, HEALTH_ROUTER);

APP.listen(PORT, () => {
	console.log(`App listening on port http://localhost:${PORT}/`);
});
