/** 
 * @file: UploadChatButton.ts
 * @author: toby gore
 * AI: 0%
 */

import { type ReactElement } from 'react';
import './UploadChatButton.scss';
import uploadIcon from '../../assets/upload_icon.png';

export function UploadChatButton(): ReactElement {
    return (
        <button id="upload-chat-button">
            <img src={uploadIcon} alt="Upload icon" />
            Upload chat
        </button>
    );
}