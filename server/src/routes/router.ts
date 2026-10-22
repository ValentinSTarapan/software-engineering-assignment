/**
 * File: router.ts
 * Author: Toby
 * AI: n/a
 *
 * Side Effects:
 * - Links routes to handlers on an express router
 *
 * How to use:
 * appRouter.get('<path>', function);
 */
import { Router } from 'express';
import { handleRootRequest } from './root.ts';
import { handleCssRequest } from './css.ts';
import { handleJavascriptRequest } from './javascript.ts';
import { handleAssetRequest } from './assets.ts';

export const appRouter: Router = Router();

appRouter.get('/', handleRootRequest);
appRouter.get('/index.html', handleRootRequest);

appRouter.get('/css/:file', handleCssRequest);

appRouter.get('/js/:file', handleJavascriptRequest);

appRouter.get('/asset/:file', handleAssetRequest);
