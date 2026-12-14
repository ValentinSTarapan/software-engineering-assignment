/**
 * Display the chatbot conversation and handle sending messages.
 * @file ChatWindow.tsx
 * @author Toby Gore + Ben Garratt + Dan Ball
 * @AI: > 10% (Assisted)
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
import SettingsButton from '../Settings/SettingsButton';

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
	const lastTopicId = history.at(-1)?.topicId ?? null;
	const seenTopicSet = new Set<string>();
	const recentReplyIds: string[] = [];

	for (const msg of history) {
		if (msg.topicId) {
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
 * Check whether a message can be sent.
 */
function isValidMessage(messageText: string): boolean {
	if (messageText === '') {
		console.warn('Empty message, will not send');
		return false;
	}

	if (messageText.length > 500) {
		alert('Message cannot exceed 500 characters.');
		return false;
	}

	return true;
}

/**
 * Send a chat request to the server and return Freddie's reply messages.
 */
async function requestReply(payload: ChatRequestInterface): Promise<MessageType[]> {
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
	return responseMessages;
}

/**
 * Display the chat window and manage communication with the chatbot server.
 */
export function ChatWindow({ messages, setMessages }: ChatWindowProps): ReactElement {
	const [isDisabled, setIsDisabled] = useState<boolean>(false);
	const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
	const messageViewRef = useRef<HTMLDivElement | null>(null);
	const bottomRef = useRef<HTMLDivElement | null>(null);

	/**
	 * Smoothly scrolls the message container to the bottom after new messages render.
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
	 */
	function appendMessage(newMessage: MessageType): void {
		setMessages((prevMessages) => [...prevMessages, newMessage]);
	}

	/**
	 * Send text to the chatbot server and show Freddie's reply.
	 */
	async function sendText(messageText: string): Promise<void> {
		if (isDisabled || !isValidMessage(messageText)) return;
		setIsDisabled(true);

		const userMessage: MessageType = {
			id: Date.now(),
			text: messageText,
			sender: MessageTypeSender.User,
		};

		const payload: ChatRequestInterface = {
			message: userMessage,
			...buildConversationContext(messages),
		};

		appendMessage(userMessage);

		appendMessage({
			id: userMessage.id + 1,
			text: '',
			sender: MessageTypeSender.FreddieTyping,
		});

		try {
			const replies = await requestReply(payload);
			await waitMs(replyWaitTime);
			removeTypingIndicator();
			await showReplies(replies);
		} catch (error) {
			console.error('Failed to send message:', error);
			removeTypingIndicator();
			appendMessage({
				id: Date.now(),
				text: "Sorry darling, I'm unable to respond at the moment.",
				sender: MessageTypeSender.Freddie,
			});
		} finally {
			setIsDisabled(false);
		}
	}

	/**
	 * Show Freddie's reply messages one at a time.
	 */
	async function showReplies(responseMessages: MessageType[]): Promise<void> {
		for (let i = 0; i < responseMessages.length; i++) {
			appendMessage(responseMessages[i]);
			if (i < responseMessages.length - 1) {
				await waitMs(replyWaitTimeInterMessage);
			}
		}
	}

	/**
	 * Remove the typing indicator from the current conversation.
	 */
	function removeTypingIndicator(): void {
		setMessages((prev) =>
			prev.filter((msg) => msg.sender !== MessageTypeSender.FreddieTyping)
		);
	}

	/**
	 * Handle the message form being submitted.
	 */
	async function sendMessage(event: SyntheticEvent<HTMLFormElement>): Promise<void> {
		event.preventDefault();

		const formData = new FormData(event.currentTarget);
		const messageText: string = (formData.get('message') ?? '').toString().trim();

		event.currentTarget.reset();
		await sendText(messageText);
	}

	return (
		<section id="chat-window">
			<div
				style={{
					position: 'absolute',
					top: '16px',
					right: '16px',
					zIndex: 3,
				}}
			>
				<SettingsButton
					onClick={() => setIsSettingsOpen((open) => !open)}
				/>
			</div>

			{/* Settings panel */}
			{isSettingsOpen && (
				<section className="settings-panel" aria-label="Settings">
					<div className="settings-panel-header">
						<h2>Settings</h2>

						<button
							type="button"
							className="settings-close-button"
							aria-label="Close settings"
							onClick={() => setIsSettingsOpen(false)}
						>
							&times;
						</button>
					</div>
				</section>
			)}

			
			<div id="conversation-window">
				<MessageView
					messages={messages}
					containerRef={messageViewRef}
					bottomRef={bottomRef}
					onSelectOption={sendText}
				/>

				<InputBox
					sendMessage={sendMessage}
					isDisabled={isDisabled}
				/>
			</div>
		</section>
	);
}
