/**
 * Display the chatbot conversation and handle sending messages.
 * @file ChatWindow.tsx
 * @author Toby Gore + Ben Garratt
 * @AI: 5% - JSDocs
 */

import {
	type SyntheticEvent,
	type ReactElement,
	useState,
	useEffect,
	useRef,
	type Dispatch,
	type SetStateAction,
} from 'react';

import './ChatWindow.scss';

import { MessageView } from '../MessageView/MessageView';
import { InputBox } from '../InputBox/InputBox';

import { MessageTypeSender, APIRoutes, type MessageType, SERVER_URL } from '../../../../shared/src/index';

/**
 * Properties required by the ChatWindow component.
 * @author Toby Gore + Ben Garratt
 * @interface ChatWindowProps
 * @property {MessageType[]} messages - The current conversation messages.
 * @property {Dispatch<SetStateAction<MessageType[]>>} setMessages - Updates the conversation messages.
 */
interface ChatWindowProps {
	messages: MessageType[];
	setMessages: Dispatch<SetStateAction<MessageType[]>>;
}

/**
 * Display the chat window and manage communication with the chatbot server.
 * @author Toby Gore + Ben Garratt
 * @param {ChatWindowProps} props - The properties passed to the component.
 * @param {MessageType[]} props.messages - The current conversation messages.
 * @param {Dispatch<SetStateAction<MessageType[]>>} props.setMessages - Updates the conversation messages.
 * @returns {ReactElement} The chatbot conversation interface.
 * @export
 */
export function ChatWindow({ messages, setMessages }: ChatWindowProps): ReactElement {
	const [isDisabled, setIsDisabled] = useState<boolean>(false);
	const messageViewRef = useRef<HTMLDivElement | null>(null);
	const bottomRef = useRef<HTMLDivElement | null>(null);

	/**
	 * Smoothly scrolls the message container to the bottom after new messages render,
	 * scheduling across two animation frames and cleaning up pending frames on update/unmount.
	 */
	useEffect(() => {
		let raf1 = 0;
		let raf2 = 0;

		raf1 = requestAnimationFrame(() => {
			raf2 = requestAnimationFrame(() => {
				const container = messageViewRef.current;
				if (!container) {
					return;
				}

				container.scrollTo({
					top: container.scrollHeight,
					behavior: 'smooth',
				});
			});
		});

		return () => {
			cancelAnimationFrame(raf1);
			cancelAnimationFrame(raf2);
		};
	}, [messages]);

	/**
	 * Append a new message to the current conversation.
	 * @author Toby Gore
	 * @param {MessageType} newMessage - The message to append.
	 * @returns {void}
	 */
	function appendMessage(newMessage: MessageType): void {
		setMessages((prevMessages) => [...prevMessages, newMessage]);
	}

	/**
	 * Pops the newest message from the current conversation.
	 * @author Toby Gore
	 * @returns {MessageType} - The most recent (now removed) message.
	 */
	function popMessage(): MessageType {
		let lastMessage: MessageType = { id: 0, sender: MessageTypeSender.Freddie, text: '' };
		setMessages((prevMessages) => {
			if (prevMessages.length >= 1) {
				lastMessage = prevMessages[prevMessages.length - 1];
			}
			return prevMessages.slice(0, -1);
		});
		return lastMessage;
	}

	/**
	 * Send a user message to the chatbot server and process its response.
	 * Handles temporary typing indicators and errors during communication.
	 * @author Toby Gore + Ben Garratt
	 * @param {SyntheticEvent<HTMLFormElement>} event - The form submission event.
	 * @returns {Promise<void>} Resolves when the message request has completed.
	 */
	async function sendMessage(event: SyntheticEvent<HTMLFormElement>): Promise<void> {
		event.preventDefault();

		const formData = new FormData(event.currentTarget);
		const messageText: string = (formData.get('message') ?? '').toString().trim();

		if (messageText === '') {
			console.warn('Empty message, will not send');
			return;
		}
		
		if (messageText.length > 500) {
			alert('Message cannot exceed 500 characters.');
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
			sender: MessageTypeSender.User,
		};

		appendMessage(newMessage);

		event.currentTarget.reset();

		appendMessage({
			id: newMessage.id + 1,
			text: '',
			sender: MessageTypeSender.FreddieTyping,
		});

		try {
			const response = await fetch(`${SERVER_URL}${APIRoutes.SEND_MESSAGE}`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(newMessage),
			});

			if (!response.ok) {
				throw new Error('Server returned an error');
			}

			const rawMessages = await response.text();
			const responseMessages: MessageType[] = JSON.parse(rawMessages);

			popMessage();
			for (const message of responseMessages) {
				appendMessage(message);
			}
		} catch (error) {
			console.error('Failed to send message:', error);

			popMessage();
			appendMessage({
				id: Date.now(),
				text: "Sorry darling, I'm unable to respond at the moment.",
				sender: MessageTypeSender.Freddie,
			});
		} finally {
			setIsDisabled(false);
		}
	}

	return (
		<section id="chat-window">
			<div id="conversation-window">
				<MessageView
					messages={messages}
					containerRef={messageViewRef}
					bottomRef={bottomRef}
				/>

				<InputBox
					sendMessage={sendMessage}
					isDisabled={isDisabled}
				/>
			</div>
		</section>
	);
}