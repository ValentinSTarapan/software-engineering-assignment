/**
 * @file FreddieTabWindow.tsx
 * @author Toby Gore + Ben Garratt
 * AI: 0%
 */

import { type ReactElement } from 'react';
import './FreddieTabWindow.scss';
import { DownloadChatButton } from '../DownloadChatButton/DownloadChatButton';
import { UploadChatButton } from '../UploadChatButton/UploadChatButton';
import freddieHero from '../../assets/freddie_hero.jpg';

/**
 * Display freddie image
 * @author Toby Gore
 * @export
 * @returns {ReactElement} 
 */
export function FreddieTabWindow(): ReactElement {
	const name: string = 'Freddie Mercury';
	const born: string = '1946';
	const death: string = '1991';
	const heroAltText: string = `picture of ${name}`;

	return (
		<section id="freddie-tab-window">
			<h1 className="title">{name}</h1>
			<h2 className="sub-title">
				{born} - {death}
			</h2>
			<hr />
			<div className="buttons">
				<DownloadChatButton />
				<UploadChatButton />
			</div>
			<img
				id="freddie-pic"
				src={freddieHero}
				alt={heroAltText}
			/>
		</section>
	);
}
