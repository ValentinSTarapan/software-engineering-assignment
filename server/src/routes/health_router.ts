/**
 * @file health_router.ts
 * @author Dan Ball
 * @AI: 2% - JSDocs
 */

import { Router } from 'express';
import { APIRoutes } from 'group-4-shared';
import { handleHealthCheck } from '../controllers/health_controller.ts';

/**
 * Router for the server health check, answering GET requests at its root.
 * @author Dan Ball
 * @howToUse Mount on the health path in server.ts: `APP.use(APIRoutes.HEALTH, HEALTH_ROUTER)`.
 * @export
 */
export const HEALTH_ROUTER: Router = Router();

HEALTH_ROUTER.get(`${APIRoutes.ROOT}`, handleHealthCheck);
