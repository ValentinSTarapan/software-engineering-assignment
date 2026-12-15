/**
 * @file SettingsButton.tsx
 * @author Ben Garratt
 * @AI: 5% - JSDocs
 */

import { type ReactElement } from 'react';
import './SettingsButton.scss';
import settingsIcon from '../../assets/settings_icon.png';

/**
 * Properties required by the SettingsButton component.
 * @interface SettingsButtonProps
 * @property {() => void} onClick - Function called when the settings button is clicked.
 */
interface SettingsButtonProps {
    onClick: () => void;
}

/**
 * Button used to open the application settings panel.
 *
 * @param {SettingsButtonProps} props - Properties passed to the SettingsButton component.
 * @returns {ReactElement} A button containing the settings icon.
 */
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
