/**
 * @file App.tsx
 * @author Toby Gore
 */

import { useState, type ReactElement } from 'react';
import { ChatWindow } from './components/ChatWindow/ChatWindow';
import './App.scss';

function App(): ReactElement {
	const [] = useState(0);

	return (
		<main id="app">
			<ChatWindow></ChatWindow>
		</main>
	);
}

export default App;
