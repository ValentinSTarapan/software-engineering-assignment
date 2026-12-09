/**
 * @file: LinkMessage.tsx
 * @author: Toby Gore
 * @ai: 80%
 * @ai-details: used for major template & content, parts refined by hand
 */

import { useState, type ReactElement } from 'react';
import './LinkMessage.scss';
import { type MessageType } from '../../../../shared/src/index';

/**
 * Properties required by the LinkMessage component.
 * @interface MessageProps
 * @property {MessageType} message - The message containing link text and optional URL (`media-src`).
 */
interface MessageProps {
	message: MessageType;
}

/**
 * Render a link card message with an external link header and an optional toggleable iframe preview.
 * @param {MessageProps} props - The properties passed to the component.
 * @param {MessageType} props.message - The message containing link text and optional URL (`media-src`).
 * @returns {ReactElement} The rendered link message card.
 * @export
 */
export function LinkMessage({ message }: MessageProps): ReactElement {
	const [showEmbed, setShowEmbed] = useState<boolean>(false);
	const url = message['media-src'] ?? '#';
	let hostname = url;

	try {
		hostname = new URL(url).hostname.replace(/^www\./, '');
	} catch {}

	const hasValidUrl = url !== '#';

	return (
		<div className={`message ${message.sender}`}>
			<div className="link-card">
				<a
					className="link-card__header"
					href={url}
					target="_blank"
					rel="noopener noreferrer"
				>
					<div className="body">
						<span className="domain">{hostname}</span>
						<span className="title">{message.text || url}</span>
					</div>
					<span
						className="arrow"
						aria-hidden="true"
					>
						↗
					</span>
				</a>

				{hasValidUrl && (
					<div className="link-card__preview">
						<button
							type="button"
							className="embed-toggle"
							onClick={() => setShowEmbed((prev) => !prev)}
							aria-expanded={showEmbed}
						>
							{showEmbed ? 'Hide preview' : 'Preview in frame'}
						</button>

						{showEmbed && (
							<div className="embed-frame">
								<iframe
									src={url}
									title={message.text || `Preview of ${hostname}`}
									loading="lazy"
									sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
								/>
							</div>
						)}
					</div>
				)}
			</div>
		</div>
	);
}
