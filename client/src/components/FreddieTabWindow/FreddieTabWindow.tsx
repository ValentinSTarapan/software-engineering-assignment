
/**
 * Display Freddie's information and the chat upload and download buttons.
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
 * Properties required by the FreddieTabWindow component.
 * @author Toby Gore + Ben Garratt
 * @interface FreddieTabWindowProps
 * @property {MessageType[]} messages - The current conversation messages.
 */
interface FreddieTabWindowProps {
  messages: MessageType[];
}

/**
 * Display Freddie's profile information and chat management buttons.
 * @author Toby Gore + Ben Garratt
 * @param {FreddieTabWindowProps} props - The properties passed to the component.
 * @param {MessageType[]} props.messages - The current conversation messages.
 * @returns {ReactElement} Freddie's profile tab and its buttons.
 * @export
 */
export function FreddieTabWindow({
  messages,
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
        <UploadChatButton />
      </div>

      <img id="freddie-pic" src={freddieHero} alt={heroAltText} />
    </section>
  );
}
