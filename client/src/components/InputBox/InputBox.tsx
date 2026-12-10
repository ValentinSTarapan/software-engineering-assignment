/** 
- @file: InputBox.tsx
- @author: toby gore + Ben Garratt
- AI: 0%
 */

import { type ReactElement, type SubmitEventHandler } from 'react';
import './InputBox.scss';
import sendIcon from '../../assets/send_icon.png';

interface InputBoxProps {
	sendMessage: SubmitEventHandler<HTMLFormElement>;
	isDisabled: boolean;
}

export function InputBox({ sendMessage, isDisabled }: InputBoxProps): ReactElement {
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
				name="message"
				id="message"
				placeholder="Have a natter with Freddie"
				disabled={isDisabled}
				maxLength={500}
				rows={1}
				wrap="soft"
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
