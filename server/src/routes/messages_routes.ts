/**
 * @file messages_routes.ts
 * @author Toby Gore
 * AI: 0%
 */

import { type Express } from 'express';

export function setRoutes(app: Express): void {
	app.get('/api/messages/get', (req, res) => {
		res.send('works');
	});

	app.get('/api/messages/get/:id', (req, res) => {
		const { id } = req.params;
		res.send(`Get messages ${id}`);
	});

	app.get('/api/messages/download', (req, res) => {
		res.send('Download chat');
	});

	app.get('/api/messages/upload/:chat', (req, res) => {
		const { chat } = req.params;
		res.send(`Upload chat, ${chat}`);
	});

	app.put('/api/messages/send/:id/:body', (req, res) => {
		res.send('Send messages route');
	});

	app.delete('/api/messages/delete/:id', (req, res) => {
		res.send('Delete messages route');
	});
}
