/**
- @file: MessageView.tsx
- @author: toby gore
- AI: 0%
 */

import { type ReactElement } from 'react';
import './MessageView.scss';
import { Message } from '../Message/Message';

export function MessageView(): ReactElement {
	const messages: Array<[string, 'mercury' | 'user']> = [
		[
			"Hello, darling. I'm Freddie. Ask me about the music, the stage, or the glorious chaos in between.",
			'mercury',
		],
		['What did performing live mean to you?', 'user'],
	];

	return (
		<div id="message-view">
			{messages.map(([message, sender], index) => (
				<Message
					key={index}
					message={message}
					sentByWho={sender}
				/>
			))}
		</div>
	);
}
