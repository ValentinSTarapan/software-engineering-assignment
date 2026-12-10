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

import {
	MessageTypeSender,
	APIRoutes,
	type MessageType,
	type ChatRequestInterface,
	SERVER_URL,
	replyWaitTime,
	replyWaitTimeInterMessage,
} from '../../../../shared/src/index';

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

function waitMs(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

function buildConversationContext(history: ReadonlyArray<MessageType>): {
	lastTopicId: string | null;
	recentReplyIds: string[];
	seenTopicIds: string[];
} {
	let lastTopicId: string | null = null;
	const seenTopicSet = new Set<string>();
	const recentReplyIds: string[] = [];

	for (const msg of history) {
		if (msg.topicId) {
			lastTopicId = msg.topicId;
			seenTopicSet.add(msg.topicId);
		}
		if (msg.replyId && !recentReplyIds.includes(msg.replyId)) {
			recentReplyIds.push(msg.replyId);
		}
	}

	return {
		lastTopicId,
		recentReplyIds: recentReplyIds.slice(-10),
		seenTopicIds: Array.from(seenTopicSet),
	};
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

		const context = buildConversationContext(messages);
		const payload: ChatRequestInterface = {
			message: newMessage,
			lastTopicId: context.lastTopicId,
			recentReplyIds: context.recentReplyIds,
			seenTopicIds: context.seenTopicIds,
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
				body: JSON.stringify(payload),
			});

			if (!response.ok) {
				throw new Error('Server returned an error');
			}

			const rawMessages = await response.text();
			const responseMessages: MessageType[] = JSON.parse(rawMessages);

			await waitMs(replyWaitTime);

			setMessages((prev) => prev.filter((msg) => msg.sender !== MessageTypeSender.FreddieTyping));

			for (let i = 0; i < responseMessages.length; i++) {
				appendMessage(responseMessages[i]);
				if (i < responseMessages.length - 1) {
					await waitMs(replyWaitTimeInterMessage);
				}
			}
		} catch (error) {
			console.error('Failed to send message:', error);

			setMessages((prev) => prev.filter((msg) => msg.sender !== MessageTypeSender.FreddieTyping));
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
