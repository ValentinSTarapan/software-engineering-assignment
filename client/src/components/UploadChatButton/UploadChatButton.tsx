/** 
 * @file: UploadChatButton.ts
 * @author: toby gore + ben garratt
 * AI: 0%
 */

import { type ReactElement } from 'react';
import './UploadChatButton.scss';
import uploadIcon from '../../assets/upload_icon.png';

/**
 * Display upload button
 * @author Toby Gore
 * @export
 * @returns {ReactElement} 
 */
export function UploadChatButton(): ReactElement {
    return (
        <button id="upload-chat-button">
            <img src={uploadIcon} alt="Upload icon" />
            Upload chat
        </button>
    );
}