/** 
- @file: InputBox.tsx
- @author: toby gore + Ben Garratt
- AI: 0%
 */

import { type ReactElement, type SubmitEventHandler, useRef } from 'react';
import './InputBox.scss';
import sendIcon from '../../assets/send_icon.png';

interface InputBoxProps {
	sendMessage: SubmitEventHandler<HTMLFormElement>;
	isDisabled: boolean;
}

export function InputBox({ sendMessage, isDisabled }: InputBoxProps): ReactElement {
	const messageInput = useRef<HTMLTextAreaElement>(null);

	function handleInput(): void {
		if (messageInput.current) {
			messageInput.current.style.height = 'auto';
			messageInput.current.style.height = `${Math.min(messageInput.current.scrollHeight, 128)}px`;
		}
	}
	return (
		<form
			id="input-box"
			onSubmit={sendMessage}
		>
			<label
				htmlFor="message"
				className="visually-hidden"
			>
				Message Input Box
			</label>
			<textarea
				ref={messageInput}
				name="message"
				id="message"
				placeholder="Have a natter with Freddie"
				disabled={isDisabled}
				maxLength={500}
				rows={1}
				onChange={handleInput}
			/>
			<button
				type="submit"
				id="send-message"
			>
				<img
					src={sendIcon}
					alt="Send Message"
					style={{ filter: 'invert()' }}
				/>
			</button>
		</form>
	);
}
