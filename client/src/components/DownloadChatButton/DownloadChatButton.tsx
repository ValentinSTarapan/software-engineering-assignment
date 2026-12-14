/**
 * Display a button that downloads the current chat history as a JSON file.
 * @file DownloadChatButton.tsx
 * @author Toby Gore + Ben Garratt
 * @AI: 2% - JSDocs
 */

import { type ReactElement } from "react";
import "./DownloadChatButton.scss";
import downloadIcon from "../../assets/download_icon.png";
import { type MessageType } from "../../../../shared/src/index";

let date = new Date();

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
   * Notify the user upon successful download.
   * @author Ben Garratt
   * @returns {void}
   */
  function downloadChat(): void {
    const chatHistory = messages.filter(
      (message) => message.sender !== "freddie-typing",
    );

    // Include the format version alongside the chat messages.
    const exportData = {
      formatVersion: 1,
      messages: chatHistory,
    };

    const json = JSON.stringify(exportData, null, 2);
    const file = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `chat-history-${date.toISOString().split("T")[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    alert("Chat history downloaded successfully to your downloads folder.");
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
