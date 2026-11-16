/**
 * @file ChatWindow.tsx
 * @author Toby Gore
 * AI: 0%
 */

import { type ReactElement } from 'react';
import './ChatWindow.scss';

import { MessageView } from '../MessageView/MessageView';
import { InputBox } from '../InputBox/InputBox';

export function ChatWindow(): ReactElement {
	return (
		<section id="chat-window">
			<MessageView></MessageView>
			<InputBox></InputBox>
		</section>
	);
}
