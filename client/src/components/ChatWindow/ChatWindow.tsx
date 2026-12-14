/**
 * Display the chatbot conversation and handle sending messages.
 * @file ChatWindow.tsx
 * @author Toby Gore + Ben Garratt + Dan Ball
 * @AI: > 10% (Assisted) - JSDocs and formatting by Claude (Anthropic, Claude Opus 5.5)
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
 * @author Toby Gore + Ben Garratt
 * @interface ChatWindowProps
 * @property {MessageType[]} messages - The current conversation messages.
 * @property {Dispatch<SetStateAction<MessageType[]>>} setMessages - Updates the conversation messages.
 */
interface ChatWindowProps {
    messages: MessageType[];
    setMessages: Dispatch<SetStateAction<MessageType[]>>;
    useFancyFonts: boolean;
    setUseFancyFonts: (enabled: boolean) => void;
    useBackgroundImage: boolean;
    setUseBackgroundImage: (enabled: boolean) => void;
    fontSize: 'small' | 'medium' | 'large';
    setFontSize: (size: 'small' | 'medium' | 'large') => void;
	highContrast: boolean;
	setHighContrast: (enabled: boolean) => void;
	increasedTextSpacing: boolean;
	setIncreasedTextSpacing: (enabled: boolean) => void;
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
 * Check whether a message can be sent, alerting the user if it is too long.
 * @author Ben Garratt + Dan Ball
 * @param {string} messageText - The trimmed message text.
 * @returns {boolean} True if the message is not empty and is within the character limit.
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
 * @author Toby Gore + Dan Ball
 * @param {ChatRequestInterface} payload - The user's message and the conversation context.
 * @returns {Promise<MessageType[]>} Resolves to Freddie's reply messages.
 * @throws {Error} If the server can't be reached or returns an error.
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
 * @author Toby Gore + Ben Garratt
 * @param {ChatWindowProps} props - The properties passed to the component.
 * @param {MessageType[]} props.messages - The current conversation messages.
 * @param {Dispatch<SetStateAction<MessageType[]>>} props.setMessages - Updates the conversation messages.
 * @returns {ReactElement} The chatbot conversation interface.
 * @export
 */
export function ChatWindow({
	messages,
	setMessages,
	useFancyFonts,
	setUseFancyFonts,
	useBackgroundImage,
	setUseBackgroundImage,
	fontSize,
	setFontSize,
	highContrast,
	setHighContrast,
	increasedTextSpacing,
	setIncreasedTextSpacing
}: ChatWindowProps): ReactElement {
	const [isDisabled, setIsDisabled] = useState<boolean>(false);
	const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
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
	 * Send text to the chatbot server as the user's message and show Freddie's reply.
	 * Handles the typing indicator and errors during communication.
	 * @author Toby Gore + Ben Garratt + Dan Ball
	 * @param {string} messageText - The trimmed message text.
	 * @returns {Promise<void>} Resolves when the reply or an error message has been shown.
	 */
	async function sendText(messageText: string): Promise<void> {
		if (isDisabled || !isValidMessage(messageText)) return;
		setIsDisabled(true);

		const userMessage: MessageType = { id: Date.now(), text: messageText, sender: MessageTypeSender.User };
		const payload: ChatRequestInterface = { message: userMessage, ...buildConversationContext(messages) };

		appendMessage(userMessage);
		appendMessage({ id: userMessage.id + 1, text: '', sender: MessageTypeSender.FreddieTyping });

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
	 * Show Freddie's reply messages one at a time, with a short pause between them.
	 * @author Toby Gore + Dan Ball
	 * @param {MessageType[]} responseMessages - Freddie's reply messages, in order.
	 * @returns {Promise<void>} Resolves when every message has been shown.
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
	 * @author Toby Gore + Dan Ball
	 * @returns {void}
	 */
	function removeTypingIndicator(): void {
		setMessages((prev) => prev.filter((msg) => msg.sender !== MessageTypeSender.FreddieTyping));
	}

	/**
	 * Handle the message form being submitted: read and clear the text box, then send its text.
	 * @author Toby Gore + Ben Garratt + Dan Ball
	 * @param {SyntheticEvent<HTMLFormElement>} event - The form submission event.
	 * @returns {Promise<void>} Resolves when the message request has completed.
	 */
	async function sendMessage(event: SyntheticEvent<HTMLFormElement>): Promise<void> {
		event.preventDefault();

		const formData = new FormData(event.currentTarget);
		const messageText: string = (formData.get('message') ?? '').toString().trim();

		event.currentTarget.reset();
		await sendText(messageText);
	}

	useEffect(() => {
    function handleKeyDown(event: KeyboardEvent): void {
        const target = event.target as HTMLElement;

        // Ignore shortcuts while typing.
        if (
            target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.isContentEditable
        ) {
            return;
        }

        // "/" focuses the message box.
        if (event.key === "/") {
            const messageBox = document.getElementById("message");

            if (
                messageBox instanceof HTMLTextAreaElement ||
                messageBox instanceof HTMLInputElement
            ) {
                event.preventDefault();
                messageBox.focus();
            }
        }

        // "s" opens settings.
        if (event.key.toLowerCase() === "s") {
            document.querySelector<HTMLButtonElement>(
                ".settings-button"
            )?.click();
        }

        // "d" downloads chat history.
		if (event.key.toLowerCase() === "d") {
			const downloadChatButton = document.getElementById(
				"download-chat-button"
			);

			if (downloadChatButton instanceof HTMLButtonElement) {
				event.preventDefault();
				downloadChatButton.click();
			}
		}

		// "u" uploads chat history.
		if (event.key.toLowerCase() === "u") {
			const uploadChatButton = document.getElementById(
				"upload-chat-button"
			);

			if (uploadChatButton instanceof HTMLButtonElement) {
				event.preventDefault();
				uploadChatButton.click();
			}
		}
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
        window.removeEventListener("keydown", handleKeyDown);
    };
}, []);

	return (
		<section
			id="chat-window"
			className={useBackgroundImage ? '' : 'no-background-image'}
		>
			<div className="settings-button-container">
				<SettingsButton onClick={() => setIsSettingsOpen((open) => !open)} />
			</div>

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
					<label className="settings-option">
						<span>Font size</span>

						<select
							value={fontSize}
							onChange={(event) =>
								setFontSize(event.target.value as 'small' | 'medium' | 'large')
							}
						>
							<option value="small">Small</option>
							<option value="medium">Medium</option>
							<option value="large">Large</option>
						</select>
					</label>
					<label className="settings-option">
						<span>Increased text spacing</span>
						<input
							type="checkbox"
							checked={increasedTextSpacing}
							onChange={(event) =>
								setIncreasedTextSpacing(event.target.checked)
							}
						/>
					</label>
					<label className="settings-option">
						<span>Use fancy fonts</span>
						<input
							type="checkbox"
							checked={useFancyFonts}
							onChange={(event) => setUseFancyFonts(event.target.checked)}
						/>
					</label>
					<label className="settings-option">
						<span>Show background image</span>
						<input
							type="checkbox"
							checked={useBackgroundImage}
							onChange={(event) => setUseBackgroundImage(event.target.checked)}
						/>
					</label>
					<label className="settings-option">
						<span>High contrast mode</span>
						<input
							type="checkbox"
							checked={highContrast}
							onChange={(event) => setHighContrast(event.target.checked)}
						/>
					</label>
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