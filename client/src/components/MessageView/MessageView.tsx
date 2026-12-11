/**
 * @file: MessageView.tsx
 * @author: toby gore
 * @AI: 0%
 */

import { type ReactElement, type RefObject } from 'react';
import './MessageView.scss';
import { Message } from '../Message/Message';
import { type MessageType } from '../../../../shared/src/index';
import {AnswerOptions} from "../AnswerOptions/AnswerOptions.tsx";

/**
 * Properties required by the MessageView component.
 * @interface MessageViewProps
 * @property {MessageType[]} messages - Ordered list of chat messages to render.
 * @property {RefObject<HTMLDivElement | null>} [containerRef] - Optional ref to the scrollable message container.
 * @property {RefObject<HTMLDivElement | null>} [bottomRef] - Optional ref to an anchor element at the bottom of the list.
 */
interface MessageViewProps {
	messages: MessageType[];
	containerRef?: RefObject<HTMLDivElement | null>;
	bottomRef?: RefObject<HTMLDivElement | null>;
	onSelectOption: (label:string) => void;
}

/**
 * Render the list of conversation messages inside the message view container.
 * @param {MessageViewProps} props - The properties passed to the component.
 * @param {MessageType[]} props.messages - Ordered list of chat messages to render.
 * @param {RefObject<HTMLDivElement | null>} [props.containerRef] - Optional ref to the scrollable message container.
 * @param {RefObject<HTMLDivElement | null>} [props.bottomRef] - Optional ref to an anchor element at the bottom of the list.
 * @returns {ReactElement} The rendered message list container.
 * @export
 */
export function MessageView({ messages, containerRef, bottomRef, onSelectOption }: MessageViewProps): ReactElement {
	const options = messages.at(-1)?.options;
	return (
		<div
			id="message-view"
			ref={containerRef}
		>
			{messages.map((message) => (
				<Message
					key={message.id}
					message={message}
				/>
			))}
			{options && (
				<AnswerOptions options={options} onSelect={onSelectOption}/>
			)}
			<div
				ref={bottomRef}
				aria-hidden="true"
			/>
		</div>
	);
}
