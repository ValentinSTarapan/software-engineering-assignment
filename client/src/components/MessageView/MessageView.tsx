/**
 * @file: MessageView.tsx
 * @author: toby gore
 * @AI: 0%
 */

import { type ReactElement, type RefObject } from 'react';
import './MessageView.scss';
import { Message } from '../Message/Message';
import { type MessageType } from '../../../../shared/src/index';

interface MessageViewProps {
	messages: MessageType[];
	containerRef?: RefObject<HTMLDivElement | null>;
	bottomRef?: RefObject<HTMLDivElement | null>;
}

export function MessageView({ messages, containerRef, bottomRef }: MessageViewProps): ReactElement {
	return (
		<div
			id="message-view"
			ref={containerRef}
		>
			{messages.map((message) => (
				<Message
					key={message.id}
					message={message}
				/>
			))}
			<div
				ref={bottomRef}
				aria-hidden="true"
			/>
		</div>
	);
}
