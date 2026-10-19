/**
 * File: server.ts
 * Author: Toby
 * AI: n/a
 */

import { WebSocketServer } from 'ws';
import { client_message } from './client_message.ts';
import { client_disconnect } from './client_disconnect.ts';

export async function createWebSocketServer(port: number) {
	const server = new WebSocketServer({ port: port });

	server.on('connection', function connection(ws) {
		ws.on('message', client_message);

		ws.on('close', client_disconnect);
	});
}
