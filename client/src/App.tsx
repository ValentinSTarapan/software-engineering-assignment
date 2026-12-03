
/**
 * Main application component.
 * Manages the shared chat messages and displays the chat window and Freddie tab.
 * @file App.tsx
 * @author Toby Gore + Ben Garratt
 * @AI: 5% - JSDocs and Pep 8 formatting.
 */

import { useState, type ReactElement } from "react";
import { ChatWindow } from "./components/ChatWindow/ChatWindow";
import { FreddieTabWindow } from "./components/FreddieTabWindow/FreddieTabWindow";
import { type MessageType } from "../../shared/src/index";
import "./App.scss";

export default function App(): ReactElement {
  const testData: MessageType[] = [
    {
      id: 1,
      text: "Hello, darling. I'm Freddie. Ask me about the music, the stage, or the glorious chaos in between.",
      sender: "freddie",
    },
  ];

  const [messages, setMessages] = useState<MessageType[]>(testData);

  return (
    <main id="app">
      <FreddieTabWindow messages={messages} />

      <ChatWindow messages={messages} setMessages={setMessages} />
    </main>
  );
}
