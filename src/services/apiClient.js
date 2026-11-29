import { API_BASE } from '../config/env';

// Thin fetch wrapper for the REAL backend.
//  - Session lives in an HttpOnly, Secure, SameSite cookie set by the server; JS never sees it.
//  - `credentials: 'include'` sends that cookie; no tokens are kept in localStorage/sessionStorage.
//  - State-changing requests send a CSRF token (double-submit pattern): the server sets a readable
//    `csrf_token` cookie and expects the same value in the X-CSRF-Token header.

export class ApiError extends Error {
  constructor(status, message, details) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

const readCookie = (name) =>
  document.cookie.split('; ').find((c) => c.startsWith(`${name}=`))?.split('=')[1];

// AuthContext subscribes to this so any 401 from any call clears the session consistently.
const listeners = new Set();
export const onUnauthorized = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export async function request(path, { method = 'GET', body, signal } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (method !== 'GET') {
    const csrf = readCookie('csrf_token');
    if (csrf) headers['X-CSRF-Token'] = decodeURIComponent(csrf);
  }

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      credentials: 'include',
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Check your connection and try again.');
  }

  const data = res.status === 204 ? null : await res.json().catch(() => null);

  if (!res.ok) {
    if (res.status === 401) listeners.forEach((fn) => fn());
    // Show a generic message to users; never echo raw server internals.
    const message =
      data?.message ||
      ({ 401: 'Please sign in to continue.', 403: 'You do not have permission to do that.', 404: 'Not found.', 429: 'Too many attempts. Please wait a moment.' }[res.status]) ||
      'Something went wrong. Please try again.';
    throw new ApiError(res.status, message, data?.errors);
  }
  return data;
}
