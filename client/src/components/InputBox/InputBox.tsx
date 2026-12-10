/** 
- @file: InputBox.tsx
- @author: toby gore + ben garratt
- AI: 0%
 */

import { type ReactElement, type SubmitEventHandler } from 'react';
import './InputBox.scss';
import sendIcon from '../../assets/send_icon.png';

/**
 * Properties required by the InputBox component.
 * @interface InputBoxProps
 * @property {SubmitEventHandler<HTMLFormElement>} sendMessage - Form submission handler for sending a message.
 * @property {boolean} isDisabled - Whether input and submission are currently disabled.
 */
interface InputBoxProps {
	sendMessage: SubmitEventHandler<HTMLFormElement>;
	isDisabled: boolean;
}

/**
 * Display input box
 * @author Toby Gore
 * @export
 * @param {InputBoxProps} param0
 * @param {SubmitEventHandler<HTMLFormElement>} param0.sendMessage
 * @param {boolean} param0.isDisabled
 * @returns {ReactElement}
 */
export function InputBox({ sendMessage, isDisabled }: InputBoxProps): ReactElement {
	return (
		<form
			id="input-box"
			onSubmit={sendMessage}
			autoComplete="off"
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
				autoComplete="off"
				autoCorrect="on"
				spellCheck={true}
			/>
			<button
				type="submit"
				id="send-message"
				disabled={isDisabled}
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
