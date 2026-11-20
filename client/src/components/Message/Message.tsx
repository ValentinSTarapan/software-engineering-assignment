/** 
 * @file: Message.ts
 * @author: toby gore
 * AI: 0%
 */

import { type ReactElement } from 'react';
import './Message.scss';


interface MessageProps {
	message: string;
	sentByWho: 'freddie' | 'user' | string;
}

export function Message({ message, sentByWho }: MessageProps): ReactElement {
	return (
		<div className={`message ${sentByWho}`}>
			<div className="bubble">{message}</div>
		</div>
	);
}