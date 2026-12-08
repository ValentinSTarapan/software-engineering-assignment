/**
- @file: MessageView.tsx
- @author: toby gore + ben garratt
- AI: 0%
 */

import { type ReactElement } from 'react';
import './MessageView.scss';
import { Message } from '../Message/Message';
import { type MessageType } from '../../../../shared/src/index';

interface MessageViewProps {
	messages: MessageType[];
}

/**
 * Show message
 * @author Toby Gore
 * @export
 * @param {MessageViewProps} param0 
 * @param {{}} param0.messages 
 * @returns {ReactElement} 
 */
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
