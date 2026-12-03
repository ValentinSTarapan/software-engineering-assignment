/**
 * Display a button that downloads the current chat history as a JSON file.
 * @file DownloadChatButton.tsx
 * @author Toby Gore + Ben Garratt
 * @AI: 5% - JSDocs and Pep 8 formatting.
 */

import { type ReactElement } from "react";
import "./DownloadChatButton.scss";
import downloadIcon from "../../assets/download_icon.png";
import { type MessageType } from "../../../../shared/src/index";

/**
 * Properties required by the DownloadChatButton component.
 * @author Ben Garratt
 * @interface DownloadChatButtonProps
 * @property {MessageType[]} messages - The messages to include in the downloaded chat history.
 */
interface DownloadChatButtonProps {
  messages: MessageType[];
}

/**
 * Display the download chat button and handle downloading the conversation.
 * @author Toby Gore + Ben Garratt
 * @param {DownloadChatButtonProps} props - The properties passed to the component.
 * @param {MessageType[]} props.messages - The current chat messages.
 * @returns {ReactElement} The download chat button.
 * @export
 */
export function DownloadChatButton({
  messages,
}: DownloadChatButtonProps): ReactElement {
  /**
   * Download the current conversation as a JSON file.
   * Temporary typing indicators are excluded from the downloaded history.
   * @author Ben Garratt
   * @returns {void}
   */
  function downloadChat(): void {
    // Exclude temporary typing indicators
    const chatHistory = messages.filter(
      (message) => message.sender !== "freddie-typing",
    );

    // Convert the conversation into JSON
    const json = JSON.stringify(chatHistory, null, 2);

    // Create the downloadable JSON file
    const file = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(file);

    // Create and trigger the download link
    const link = document.createElement("a");
    link.href = url;
    link.download = "chat-history.json";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Release the temporary URL
    URL.revokeObjectURL(url);
  }

  return (
    <button
      id="download-chat-button"
      title="Download a copy of your chat"
      onClick={downloadChat}
    >
      <img src={downloadIcon} alt="Download Icon" />
      Download Chat
    </button>
  );
}
