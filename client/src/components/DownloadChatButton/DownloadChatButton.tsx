/** 
 * @file: DownloadChatButton.ts
 * @author: toby gore
 * AI: 0%
 */

import { type ReactElement } from 'react';
import './DownloadChatButton.scss';
import downloadIcon from '../../assets/download_icon.png'; 

export function DownloadChatButton(): ReactElement {
    return (
        <button id="download-chat-button" title="Download a copy of your chat">
            <img src={downloadIcon} alt="Download Icon" />
            Download Chat
        </button>
    );
}