/**
 * @file App.tsx
 * @author Toby Gore
 * AI: 0%
 */

import { useState, type ReactElement } from 'react';
import { ChatWindow } from './components/ChatWindow/ChatWindow';
import { FreddieTabWindow } from './components/FreddieTabWindow/FreddieTabWindow';
import './App.scss';

/**
	 * Main app container 
 *
 * @export
 * @returns {ReactElement} 
 */
export default function App(): ReactElement {
	const [] = useState(0);

	return (
		<main id="app">
			<FreddieTabWindow></FreddieTabWindow>
			<ChatWindow></ChatWindow>
		</main>
	);
}
