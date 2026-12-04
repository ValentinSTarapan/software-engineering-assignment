/**
 * @file FreddieTabWindow.tsx
 * @author Toby Gore + Ben Garratt
 * @AI: 5% - JSDocs and Pep 8 formatting.
 */

import { type ReactElement } from "react";
import "./FreddieTabWindow.scss";

import { DownloadChatButton } from "../DownloadChatButton/DownloadChatButton";
import { UploadChatButton } from "../UploadChatButton/UploadChatButton";

import { type MessageType } from "../../../../shared/src/index";

import freddieHero from "../../assets/freddie_hero.jpg";

/**
 * Props for the FreddieTabWindow component.
 */
interface FreddieTabWindowProps {
  /**
   * The current chat messages displayed in the application.
   */
  messages: MessageType[];

  /**
   * Callback used to replace the current chat with uploaded messages.
   * @param {MessageType[]} messages - The uploaded chat messages.
   * @returns {void}
   */
  onUpload: (messages: MessageType[]) => void;
}

/**
 * Displays Freddie Mercury's profile information and the chat
 * download and upload buttons.
 *
 * @param {FreddieTabWindowProps} props - The component properties.
 * @returns {ReactElement} The Freddie profile window.
 */
export function FreddieTabWindow({
  messages,
  onUpload,
}: FreddieTabWindowProps): ReactElement {
  const name: string = "Freddie Mercury";
  const born: string = "1946";
  const death: string = "1991";
  const heroAltText: string = `picture of ${name}`;

  return (
    <section id="freddie-tab-window">
      <h1 className="title">{name}</h1>

      <h2 className="sub-title">
        {born} - {death}
      </h2>

      <div className="buttons">
        <DownloadChatButton messages={messages} />
        <UploadChatButton onUpload={onUpload} />
      </div>

      <img id="freddie-pic" src={freddieHero} alt={heroAltText} />
    </section>
  );
}