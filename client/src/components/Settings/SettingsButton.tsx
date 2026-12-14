/**
 * @file SettingsButton.tsx
 * @author Ben Garratt
 * @AI: 0%
 */

import { type ReactElement } from 'react';
import './SettingsButton.scss';
import settingsIcon from '../../assets/settings_icon.png';

interface SettingsButtonProps {
	onClick: () => void;
}

/** Button used to open the application settings panel. */
export default function SettingsButton({ onClick }: SettingsButtonProps): ReactElement {
	return (
		<button
			type="button"
			id="settings-button"
			className="settings-button"
			onClick={onClick}
			aria-label="Open settings"
			title="Settings"
		>
			<img src={settingsIcon} alt="" />
		</button>
	);
}