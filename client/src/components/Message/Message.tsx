/** 
 * @file: Message.ts
 * @author: toby gore + ben garratt
 * AI: 0%
 */

import { type ReactElement } from 'react';
import './Message.scss';


interface MessageProps {
	message: string;
	sentByWho: 'freddie' | 'user' | string;
}

/**
 * Display message bubble
 * @author Toby Gore
 * @export
 * @param {MessageProps} param0 
 * @param {string} param0.message 
 * @param {string} param0.sentByWho 
 * @returns {ReactElement} 
 */
export function Message({ message, sentByWho }: MessageProps): ReactElement {
	return (
		<div className={`message ${sentByWho}`}>
			<div className="bubble">{message}</div>
		</div>
	);
}