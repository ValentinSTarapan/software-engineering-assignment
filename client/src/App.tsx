/**
 * @file App.tsx
 * @author Toby Gore + Ben Garratt
 * @AI: 2% - JSDocs
 */

import { useState, type ReactElement } from 'react';
import { ChatWindow } from './components/ChatWindow/ChatWindow';
import { FreddieTabWindow } from './components/FreddieTabWindow/FreddieTabWindow';
import { type MessageType, MessageTypeSender } from '../../shared/src/index';
import './App.scss';

/**
 * Main application component.
 *
 * Maintains the shared chat message state and provides the chat
 * history to both the chat window and Freddie's profile window.
 *
 * @returns {ReactElement} The main application layout.
 */
export default function App(): ReactElement {
	const testData: MessageType[] = [
		{
			id: 1,
			text: "Hello, darling. I'm Freddie. Ask me about the music, the stage, or the glorious chaos in between.",
			sender: MessageTypeSender.Freddie,
		},
		// {
		// 	id: 2,
		// 	text: 'test img',
		// 	sender: MessageTypeSender.FreddieMediaImage,
		// 	'media-src':
		// 		'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg.freepik.com%2Fpremium-photo%2Fepic-mountain-picture-with-sunset-colorful-cumulonimbus-cloud-nature-landscape-anime-style_1003829-144980.jpg&f=1&nofb=1&ipt=38f395f835a81094c07ca3dee4dd2ccfd042de06cd7eff540759b6ca4fd8e427&ipo=images',
		// },
		// {
		// 	id: 3,
		// 	text: 'test audio',
		// 	sender: MessageTypeSender.FreddieMediaAudio,
		// 	'media-src': 'https://radio.t440s.duckdns.org/recordings/ep-030.mp3',
		// },
		// {
		// 	id: 4,
		// 	text: 'test link',
		// 	sender: MessageTypeSender.FreddieMediaLink,
		// 	'media-src': 'https://t440s.duckdns.org/',
		// },
	];

	const [messages, setMessages] = useState<MessageType[]>(testData);
	const [useFancyFonts, setUseFancyFonts] = useState<boolean>(() => {
		return localStorage.getItem('useFancyFonts') !== 'false';
	});

	const [useBackgroundImage, setUseBackgroundImage] = useState<boolean>(() => {
	return localStorage.getItem('useBackgroundImage') !== 'false';
	});

	const [increasedTextSpacing, setIncreasedTextSpacing] = useState<boolean>(() => {
    return localStorage.getItem('increasedTextSpacing') === 'true';
	});

	/** Update and save the increased text spacing preference. */
	function updateTextSpacing(enabled: boolean): void {
		setIncreasedTextSpacing(enabled);
		localStorage.setItem('increasedTextSpacing', String(enabled));
	}

	/** Update font size  */
	type FontSize = 'small' | 'medium' | 'large';

	const [fontSize, setFontSize] = useState<FontSize>(() => {
		const savedSize = localStorage.getItem('fontSize');

		if (
			savedSize === 'small' ||
			savedSize === 'medium' ||
			savedSize === 'large'
		) {
			return savedSize;
		}

		return 'medium';
	});

	/** Update and save the font-size preference. */
	function updateFontSize(size: FontSize): void {
		setFontSize(size);
		localStorage.setItem('fontSize', size);
	}

	/** Update the shared font preference and persist it for future visits. */
	function updateFancyFonts(enabled: boolean): void {
		setUseFancyFonts(enabled);
		localStorage.setItem('useFancyFonts', String(enabled));
	}
	/** Update the background image preference and persist it. */
	function updateBackgroundImage(enabled: boolean): void {
		setUseBackgroundImage(enabled);
		localStorage.setItem('useBackgroundImage', String(enabled));
	}
	const [highContrast, setHighContrast] = useState<boolean>(() => {
		return localStorage.getItem('highContrast') === 'true';
	});

	/** Update and save the high contrast preference. */
	function updateHighContrast(enabled: boolean): void {
		setHighContrast(enabled);
		localStorage.setItem('highContrast', String(enabled));
	}

	/**
	 * Replaces the current chat messages with an uploaded chat history.
	 *
	 * @param {MessageType[]} uploadedMessages - The messages from the uploaded file.
	 * @returns {void}
	 */
	function uploadMessages(uploadedMessages: MessageType[]): void {
		setMessages(uploadedMessages);
	}

	return (
		<main
			id="app"
			className={[
				!useFancyFonts ? 'plain-fonts' : '',
				highContrast ? 'high-contrast' : '',
        		`font-size-${fontSize}`,
				increasedTextSpacing ? 'increased-text-spacing' : '',
			].filter(Boolean).join(' ')}
		>
			<FreddieTabWindow
				messages={messages}
				onUpload={uploadMessages}
			/>

			<ChatWindow
				messages={messages}
				setMessages={setMessages}
				useFancyFonts={useFancyFonts}
				setUseFancyFonts={updateFancyFonts}
				useBackgroundImage={useBackgroundImage}
				setUseBackgroundImage={updateBackgroundImage}
				fontSize={fontSize}
				setFontSize={updateFontSize}
				highContrast={highContrast}
				setHighContrast={updateHighContrast}
				increasedTextSpacing={increasedTextSpacing}
				setIncreasedTextSpacing={updateTextSpacing}
			/>
		</main>
	);
}