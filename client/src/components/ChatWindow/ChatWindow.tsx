/**
- @file ChatWindow.tsx
- @author Toby Gore
- AI: 1% (template text was taken from the generated prototype designs)
 */

import { type SyntheticEvent, type ReactElement, useState } from 'react';
import './ChatWindow.scss';

import { MessageView } from '../MessageView/MessageView';
import { InputBox } from '../InputBox/InputBox';
import { DownloadChatButton } from '../DownloadChatButton/DownloadChatButton';
import { UploadChatButton } from '../UploadChatButton/UploadChatButton';
import { type MessageType } from '../../../../shared/src/index';

export function ChatWindow(): ReactElement {
	const [isDisabled, setIsDisabled] = useState<boolean>(false);
	const testData: MessageType[] = [
		{
			id: 1,
			text: "Hello, darling. I'm Freddie. Ask me about the music, the stage, or the glorious chaos in between.",
			sender: 'freddie',
		},
	];
	const [messages, setMessages] = useState<MessageType[]>(testData);

	function appendMessage(newMessage: MessageType): void {
		setMessages((prevMessages) => [...prevMessages, newMessage]);
	}

	function popMessage(): MessageType | null {
		const message = messages[messages.length - 1];
		setMessages((prevMessages) => prevMessages.slice(0, prevMessages.length - 2));
		return message;
	}

	async function sendMessage(event: SyntheticEvent<HTMLFormElement>): Promise<void> {
		event.preventDefault();

		const formData = new FormData(event.currentTarget);
		const messageText: string = (formData.get('message') ?? '').toString().trim();

		if (messageText === '') {
			console.warn('Empty message, will not send');
			return;
		}

		if (isDisabled) {
			console.warn('Disabled message, will not send');
			return;
		}

		console.info(`Message: ${messageText}`);

		setIsDisabled(true);

		const newMessage: MessageType = {
			id: Date.now(),
			text: messageText,
			sender: 'user',
		};

		appendMessage(newMessage);

		appendMessage({
			id: newMessage.id + 1,
			text: '',
			sender: 'freddie-typing',
		});

		event.currentTarget.reset();
	}

	return (
		<section id="chat-window">
			<div id="top-bar">
				<h1 className="title">Conversation</h1>
				<div className="buttons">
					<DownloadChatButton />
					<UploadChatButton />
				</div>
			</div>
			<div id="conversation-window">
				<MessageView messages={messages} />
				<InputBox
					sendMessage={sendMessage}
					isDisabled={isDisabled}
				/>
			</div>
		</section>
	);
}
