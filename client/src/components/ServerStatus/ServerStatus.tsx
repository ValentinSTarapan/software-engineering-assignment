/**
 * @file ServerStatus.tsx
 * @author Dan Ball
 * @AI: 2% - JSDocs
 */

import { useEffect, useState, type ReactElement } from 'react';
import './ServerStatus.scss';
import { APIRoutes, SERVER_URL } from '../../../../shared/src/index';

/**
 * How long to wait for the server to answer a health check before treating it as offline.
 */
const HEALTH_CHECK_TIMEOUT_MS: number = 3000;

/**
 * How often to check the server's health.
 */
const HEALTH_CHECK_INTERVAL_MS: number = 5000;

/**
 * The possible connection states shown by the indicator.
 */
type ServerStatusType = 'checking' | 'online' | 'offline';

/**
 * The text shown beside the indicator for each connection state.
 */
const STATUS_LABELS: Record<ServerStatusType, string> = {
    checking: 'Connecting...',
    online: 'Connected',
    offline: 'Offline',
};

/**
 * Display whether the client can currently reach the server.
 * Checks once on mount, then repeats every HEALTH_CHECK_INTERVAL_MS until unmounted.
 * @author Dan Ball
 * @returns {ReactElement} The server status indicator.
 * @sideEffects Sends a GET request to the server's health route on every check.
 * @howToUse Place `<ServerStatus />` anywhere in the layout; it takes no props.
 * @export
 */
export function ServerStatus(): ReactElement {
    const [status, setStatus] = useState<ServerStatusType>('checking');

    /**
     * Ask the server for its health once and update the status.
     * A failed request, an error response, or a timeout all count as offline.
     * @author Dan Ball
     * @returns {Promise<void>} Resolves once the status has been updated.
     * @sideEffects Sends a non-cached GET request to the health route; updates component state.
     * @howToUse Called by the polling effect; no need to call it directly.
     */
    async function checkServerHealth(): Promise<void> {
        try {
            const response: Response = await fetch(`${SERVER_URL}${APIRoutes.HEALTH}`, {
                cache: 'no-store',
                signal: AbortSignal.timeout(HEALTH_CHECK_TIMEOUT_MS),
            });
            setStatus(response.ok ? 'online' : 'offline');
        } catch {
            setStatus('offline');
        }
    }

    useEffect(() => {
        checkServerHealth();
        const intervalId: number = window.setInterval(checkServerHealth, HEALTH_CHECK_INTERVAL_MS);
        return () => window.clearInterval(intervalId);
    }, []);

    return (
        <div id="server-status" role="status">
            <span className={`indicator ${status}`} aria-hidden="true" />
            <span className="label">{STATUS_LABELS[status]}</span>
        </div>
    );
}
