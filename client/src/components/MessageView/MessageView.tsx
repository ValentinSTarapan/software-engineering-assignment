/**
- @file: MessageView.tsx
- @author: toby gore
- AI: 0%
 */

import { type ReactElement } from 'react';
import './MessageView.scss';
import { Message } from '../Message/Message';
import { type MessageType } from '../../../../shared/src/index';

interface MessageViewProps {
	messages: MessageType[];
}

export function MessageView({ messages }: MessageViewProps): ReactElement {
	return (
		<div id="message-view">
			{messages.map(({ id, text, sender }) => (
				<Message
					key={id}
					message={text}
					sentByWho={sender}
				/>
			))}
		</div>
	);
}
