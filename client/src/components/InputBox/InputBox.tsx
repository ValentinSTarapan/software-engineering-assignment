/** 
- @file: InputBox.tsx
- @author: toby gore
- AI: 0%
 */

import { type ReactElement } from 'react';
import './InputBox.scss';

export function InputBox(): ReactElement {
    return (
        <form id="input-box">
            <input type="text" name="message" id="message" placeholder="Have a netter with Freddie" />
            <button type="submit" id="send-message">→</button>
        </form>
    );
}