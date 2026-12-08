/**
 * @file: Message.tsx
 * @author: toby gore
 * @AI: 0%
 */

import { type ReactElement } from 'react';
import './Message.scss';
import { MessageTypeSender, type MessageType } from '../../../../shared/src/index';
import placeholderImage from '../../assets/placeholder_img.png';
import { LinkMessage } from '../LinkMessage/LinkMessage';

interface MessageProps {
	message: MessageType;
}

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
						<div className="aud-header">
							<span className="aud-badge">Voice Note</span>
						</div>
						<audio
							src={message['media-src'] ?? ''}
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
