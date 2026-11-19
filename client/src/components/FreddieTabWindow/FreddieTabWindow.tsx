/**
 * @file FreddieTabWindow.tsx
 * @author Toby Gore
 * AI: 0%
 */

import { type ReactElement } from 'react';
import './FreddieTabWindow.scss';
import freddieHero from '../../assets/freddie_hero.jpg';

export function FreddieTabWindow(): ReactElement {
	const name: string = 'Freddie Mercury';
	const bourn: string = '1946';
	const death: string = '1991';
	const heroAltText: string = `picture of ${name}`;

	return (
		<section id="freddie-tab-window">
			<h1 className="title">{name}</h1>
			<h3 className="sub-title">
				{bourn} - {death}
			</h3>
			<img
				id="freddie-pic"
				src={freddieHero}
				alt={heroAltText}
			/>
		</section>
	);
}
