/**
 * @file App.tsx
 * @author Toby Gore + Ben Garratt
 * @AI: 5% - JSDocs and Pep 8 formatting.
 */

import { useState, type ReactElement } from "react";
import { ChatWindow } from "./components/ChatWindow/ChatWindow";
import { FreddieTabWindow } from "./components/FreddieTabWindow/FreddieTabWindow";
import { type MessageType } from "../../shared/src/index";
import "./App.scss";

/**
 * Main application component.
 *
 * Maintains the shared chat message state and provides the chat
 * history to both the chat window and Freddie's profile window.
 *
 * @returns {ReactElement} The main application layout.
 */
export default function App(): ReactElement {
  const testData: MessageType[] = [
    {
      id: 1,
      text: "Hello, darling. I'm Freddie. Ask me about the music, the stage, or the glorious chaos in between.",
      sender: "freddie",
    },
  ];

  const [messages, setMessages] = useState<MessageType[]>(testData);

  /**
   * Replaces the current chat messages with an uploaded chat history.
   *
   * @param {MessageType[]} uploadedMessages - The messages from the uploaded file.
   * @returns {void}
   */
  function uploadMessages(uploadedMessages: MessageType[]): void {
    setMessages(uploadedMessages);
  }

  return (
    <main id="app">
      <FreddieTabWindow
        messages={messages}
        onUpload={uploadMessages}
      />

      <ChatWindow messages={messages} setMessages={setMessages} />
    </main>
  );
}