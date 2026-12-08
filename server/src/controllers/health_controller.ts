/**
 * @file health_controller.ts
 * @author Dan Ball
 * @AI: 2% - JSDocs
 */

import { type Request, type Response } from 'express';

/**
 * Respond to a health check, confirming the server is running.
 * The response is marked as non-cacheable so every check reaches the server.
 * @author Dan Ball
 * @param {Request} _request - The incoming request (unused).
 * @param {Response} response - The response sent back to the client.
 * @returns {Promise<void>} Resolves once the response has been sent.
 * @sideEffects Sends an HTTP response with a `Cache-Control: no-store` header.
 * @howToUse Register as the handler for a GET route, e.g. `HEALTH_ROUTER.get(APIRoutes.ROOT, handleHealthCheck)`.
 * @export
 */
export async function handleHealthCheck(_request: Request, response: Response): Promise<void> {
    response.set('Cache-Control', 'no-store');
    response.json({ status: 'ok' });
}
