import { request } from './apiClient';

// REAL backend contract. Every method below maps to one endpoint (see README for the full contract).
// The backend, not this file, decides roles, attendance validity and volunteer hours.

const qs = (params = {}) => {
  const s = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '' && v != null)).toString();
  return s ? `?${s}` : '';
};

export const realApi = {
  auth: {
    me: () => request('/auth/me'),
    login: ({ email, password }) => request('/auth/login', { method: 'POST', body: { email, password } }),
    adminLogin: ({ email, password }) => request('/auth/admin/login', { method: 'POST', body: { email, password } }),
    // NOTE: no `role` field is ever sent. The server always creates role = volunteer.
    register: (payload) => request('/auth/register', { method: 'POST', body: payload }),
    logout: () => request('/auth/logout', { method: 'POST' }),
  },
  profile: {
    get: () => request('/me/profile'),
    update: (payload) => request('/me/profile', { method: 'PATCH', body: payload }),
  },
  events: {
    list: (params) => request(`/events${qs(params)}`),
    get: (id) => request(`/events/${encodeURIComponent(id)}`),
    create: (payload) => request('/admin/events', { method: 'POST', body: payload }),
    update: (id, payload) => request(`/admin/events/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
    remove: (id) => request(`/admin/events/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  },
  registrations: {
    mine: () => request('/me/registrations'),
    register: (eventId) => request(`/events/${encodeURIComponent(eventId)}/register`, { method: 'POST' }),
    cancel: (eventId) => request(`/events/${encodeURIComponent(eventId)}/register`, { method: 'DELETE' }),
    forEvent: (eventId) => request(`/admin/events/${encodeURIComponent(eventId)}/registrations`),
    all: () => request('/admin/registrations'),
    assign: (eventId, volunteerId) =>
      request(`/admin/events/${encodeURIComponent(eventId)}/assignments`, { method: 'POST', body: { volunteerId } }),
    unassign: (eventId, volunteerId) =>
      request(`/admin/events/${encodeURIComponent(eventId)}/assignments/${encodeURIComponent(volunteerId)}`, { method: 'DELETE' }),
  },
  volunteers: {
    list: (params) => request(`/admin/volunteers${qs(params)}`),
  },
  attendance: {
    // Volunteer submits ONLY the scanned code. Server validates expiry, event, registration and awards hours.
    checkIn: (code) => request('/attendance/check-in', { method: 'POST', body: { code } }),
    mine: () => request('/me/attendance'),
    // Admin: server issues a short-lived, single-event signed code.
    generateQr: (eventId) => request(`/admin/events/${encodeURIComponent(eventId)}/qr`, { method: 'POST' }),
    forEvent: (eventId) => request(`/admin/events/${encodeURIComponent(eventId)}/attendance`),
  },
  stats: {
    mine: () => request('/me/stats'),
    admin: () => request('/admin/stats'),
    reports: () => request('/admin/reports'),
  },
  certificates: {
    mine: () => request('/me/certificates'),
    // Server-rendered PDF. Use the returned URL with a normal browser download.
    downloadUrl: (id) => `/api/me/certificates/${encodeURIComponent(id)}/download`,
  },
  announcements: {
    list: () => request('/announcements'),
    create: (payload) => request('/admin/announcements', { method: 'POST', body: payload }),
    remove: (id) => request(`/admin/announcements/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  },
};
