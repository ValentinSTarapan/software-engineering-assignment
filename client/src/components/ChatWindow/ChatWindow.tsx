/**
- @file ChatWindow.tsx
- @author Toby Gore + Ben Garratt
- AI: 1% (template text was taken from the generated prototype designs)
 */

import { type SyntheticEvent, type ReactElement, useState } from 'react';
import './ChatWindow.scss';

import { MessageView } from '../MessageView/MessageView';
import { InputBox } from '../InputBox/InputBox';
import { type MessageType, SERVER_URL } from '../../../../shared/src/index';

/**
 * Return the chat window component, which contains the message view and input box.
 * @export
 * @author Toby Gore
 * @function ChatWindow
 * @returns {ReactElement} 
 */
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

	/**
	 * Append a new message to the messages state.
 	 * @author Toby Gore
	 * @param {MessageType} newMessage 
	 */
	function appendMessage(newMessage: MessageType): void {
		setMessages((prevMessages) => [...prevMessages, newMessage]);
	}

	/**
	 * Remove the last message from the messages state.
 	 * @author Toby Gore
	 * @returns {MessageType | null} The removed message, or null if no messages exist.
	 */
	function popMessage(): MessageType | null {
		const message = messages[messages.length - 1];
		setMessages((prevMessages) => prevMessages.slice(0, prevMessages.length - 1));
		return message;
	}

	/**
	 * Message Validation
	 *
	 * @async
	 * @param {SyntheticEvent<HTMLFormElement>} event 
	 * @returns {Promise<void>} 
	 */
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

		event.currentTarget.reset();

		appendMessage({
			id: newMessage.id + 1,
			text: '',
			sender: 'freddie-typing',
		});

		let message: MessageType = {
			id: Date.now(),
			text: "Sorry darling I'm unable to respond at the moment",
			sender: 'freddie',
		};

		const response = await fetch(SERVER_URL, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(newMessage),
		});

		if (!response.ok) {
			throw new Error('Server returned an error');
		}

		const rawMessage = await response.text();
		message = JSON.parse(rawMessage);

		popMessage();
		appendMessage(message);

		setIsDisabled(false);
	}

	return (
		<section id="chat-window">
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
