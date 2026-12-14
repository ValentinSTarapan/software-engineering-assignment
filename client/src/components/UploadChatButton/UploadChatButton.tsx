/**
 * @file UploadChatButton.tsx
 * @author Toby Gore + Ben Garratt
 * @AI: 2% - JSDocs
 */

import { type ReactElement, type ChangeEvent, useRef } from "react";
import "./UploadChatButton.scss";
import uploadIcon from "../../assets/upload_icon.png";
import { type MessageType } from "../../../../shared/src/index";

/**
 * Props for the UploadChatButton component.
 */
interface UploadChatButtonProps {
  /**
   * Callback used to update the current chat with uploaded messages.
   * @param {MessageType[]} messages - The uploaded chat messages.
   * @returns {void}
   */
  onUpload: (messages: MessageType[]) => void;
}

/**
 * Supported chat file format version.
 */
const CHAT_FORMAT_VERSION = 1;

/**
 * Checks whether parsed JSON data is a valid array of chat messages.
 * Each message must contain a numeric ID, string text, and a valid sender.
 * @param {unknown} data - The parsed JSON data to validate.
 * @returns {data is MessageType[]} True if the data is a valid message array.
 */
function isMessageArray(data: unknown): data is MessageType[] {
  return (
    Array.isArray(data) &&
    data.every((message: unknown) => {
      if (typeof message !== "object" || message === null) {
        return false;
      }

      const candidate = message as Record<string, unknown>;

      return (
        typeof candidate.id === "number" &&
        typeof candidate.text === "string" &&
        (candidate.sender === "user" || candidate.sender === "freddie")
      );
    })
  );
}

/**
 * Checks whether the uploaded file has a supported format version
 * and contains a valid array of chat messages.
 *
 * @param {unknown} data - The parsed JSON data.
 * @returns {data is { formatVersion: number; messages: MessageType[] }}
 * True if the file is valid and supported.
 */
function isValidChatFile(
  data: unknown,
): data is { formatVersion: number; messages: MessageType[] } {
  if (typeof data !== "object" || data === null) {
    return false;
  }

  const candidate = data as Record<string, unknown>;

  return (
    candidate.formatVersion === CHAT_FORMAT_VERSION &&
    isMessageArray(candidate.messages)
  );
}

/**
 * Displays the upload button and handles the selection and processing
 * of a previously downloaded chat history JSON file.
 *
 * @param {UploadChatButtonProps} props - The component properties.
 * @returns {ReactElement} The upload button and hidden file input.
 */
export function UploadChatButton({
  onUpload,
}: UploadChatButtonProps): ReactElement {
  const fileInputRef = useRef<HTMLInputElement>(null);

  /**
   * Reads the selected JSON file, validates its contents, and passes
   * the uploaded messages to the onUpload callback.
   *
   * @param {ChangeEvent<HTMLInputElement>} event - The file input change event.
   * @returns {Promise<void>} Resolves when the upload has been processed.
   */
  async function uploadChat(
    event: ChangeEvent<HTMLInputElement>,
  ): Promise<void> {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    try {
      const fileContents = await file.text();
      const chatHistory: unknown = JSON.parse(fileContents);

      if (typeof chatHistory !== "object" || chatHistory === null) {
        throw new Error("Invalid chat file.");
      }

      const candidate = chatHistory as Record<string, unknown>;

      if (candidate.formatVersion !== CHAT_FORMAT_VERSION) {
        throw new Error(
          "This chat file uses an unsupported format version. Please upload a supported chat file.",
        );
      }

      if (!isValidChatFile(chatHistory)) {
        throw new Error(
          "This file is not a valid chat history. Please select a valid chat file.",
        );
      }

      // Only update the current chat after all validation succeeds.
      onUpload(chatHistory.messages);

      alert("Chat history uploaded successfully!");
    } catch (error) {
      console.error("Failed to upload chat:", error);

      if (error instanceof Error && error.message.includes("unsupported format version")) {
        alert(error.message);
      } else {
        alert(
          "Unable to upload chat. This file is invalid or corrupted. Your current chat has not been changed.",
        );
      }
    } finally {
      event.target.value = "";
    }
  }

  return (
    <>
      <input
        ref={fileInputRef}
        id="upload-chat-input"
        type="file"
        accept=".json,application/json"
        onChange={uploadChat}
        hidden
      />

      <button
        id="upload-chat-button"
        onClick={() => fileInputRef.current?.click()}
      >
        <img src={uploadIcon} alt="Upload icon" />
        Upload chat
      </button>
    </>
  );
}
