/**
- @file index.ts
- @author Toby Gore + Sorin Tarapan
- AI: 0%
 */
export const MessageTypeSender = {
    User: 'user',
    Freddie: 'freddie',
};
export const PORT = 5172;
const isLocal = typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
export const SERVER_URL = isLocal ? `http://localhost:${PORT}` : `https://server.freddie.t440s.duckdns.org`;
export class APIRoutes {
    static SEND_MESSAGE = '/api/messages/send';
    static ROOT = '/';
}
