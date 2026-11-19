/**
 * @file ChatWindow.tsx
 * @author Toby Gore
 * AI: 0%
 */

import { type ReactElement } from 'react';
import './ChatWindow.scss';

import { MessageView } from '../MessageView/MessageView';
import { InputBox } from '../InputBox/InputBox';
import { DownloadChatButton } from '../DownloadChatButton/DownloadChatButton';
import { UploadChatButton } from '../UploadChatButton/UploadChatButton';

export function ChatWindow(): ReactElement {
	return (
		<section id="chat-window">
			<div id="top-bar">
				<h1 className="title">Conversation</h1>
				<div className="buttons">
					<DownloadChatButton></DownloadChatButton>
					<UploadChatButton></UploadChatButton>
				</div>
			</div>
			<div id="conversation-window">
				<MessageView></MessageView>
				<InputBox></InputBox>
			</div>
		</section>
	);
}
