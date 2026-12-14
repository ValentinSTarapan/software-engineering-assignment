/**
 * @file: Message.tsx
 * @author: toby gore
 * @AI: 0%
 */

import { type ReactElement } from 'react';
import './Message.scss';
import { MessageTypeSender, SERVER_URL, type MessageType } from '../../../../shared/src/index';
import placeholderImage from '../../assets/placeholder_img.png';
import { LinkMessage } from '../LinkMessage/LinkMessage';

/**
 * Properties required by the Message component.
 * @interface MessageProps
 * @property {MessageType} message - The chat message data to display.
 */
interface MessageProps {
	message: MessageType;
}

/**
 * Render a single chat message based on its sender type (text bubble, audio player with optional
 * transcript, image bubble, or link card).
 * @param {MessageProps} props - The properties passed to the component.
 * @param {MessageType} props.message - The chat message data to display.
 * @returns {ReactElement} The rendered message element.
 * @export
 */
export function Message({ message }: MessageProps): ReactElement {
	switch (message.sender) {
		case MessageTypeSender.Freddie:
		case MessageTypeSender.FreddieTyping:
		case MessageTypeSender.User:
			return (
				<div className={`message ${message.sender}`}>
					<div className="bubble">{message.text}</div>
				</div>
			);

		case MessageTypeSender.FreddieMediaAudio:
			return (
				<div className={`message ${message.sender}`}>
					<div className="aud-bubble">
						<audio
							src={resolveMediaSrc(message['media-src'])}
							autoPlay
							controls
							preload="metadata"
						/>
						{message.text && (
							<details className="transcript">
								<summary>
									<span>Transcription</span>
								</summary>
								<div className="transcript-body">{message.text}</div>
							</details>
						)}
					</div>
				</div>
			);

		case MessageTypeSender.FreddieMediaImage:
			return (
				<div className={`message ${message.sender}`}>
					<div className="img-bubble">
						<img
							src={message['media-src'] ?? placeholderImage}
							alt={message.text.length ? message.text : 'freddie sent an image'}
						/>
					</div>
				</div>
			);

		case MessageTypeSender.FreddieMediaLink:
			return <LinkMessage message={message} />;

		default:
			return (
				<div className="message">
					<div className="bubble">{message.text}</div>
				</div>
			);
	}
}

function resolveMediaSrc(src: string | undefined): string {
	if (!src) return '';
	if (src.startsWith('http://') || src.startsWith('https://')) return src;
	return `${SERVER_URL}${src.startsWith('/') ? '' : '/'}${src}`;
}
