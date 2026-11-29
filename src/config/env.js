// Public, non-secret configuration only. NEVER put API keys, tokens or credentials here:
// anything in a browser bundle is visible to every visitor.

// DEMO MODE: when true the app runs against an in-memory fake backend (src/services/mockApi.js).
// Demo mode is NOT secure authentication. Set VITE_DEMO_MODE=false for real backend integration.
export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE !== 'false';

// Same-origin path (reverse proxy / Vite dev proxy) so HttpOnly SameSite cookies work.
export const API_BASE = import.meta.env.VITE_API_BASE || '/api';

export const APP_NAME = 'KaiJodi';
export const TAGLINE = 'Joining Hands, Creating Impact';
