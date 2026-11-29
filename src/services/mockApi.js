import { users as seedUsers, events as seedEvents, registrations as seedRegs, attendance as seedAtt, announcements as seedAnn, monthlyHours } from '../data/mockData';
import { ApiError } from './apiClient';

// ============================================================================
//  DEMO BACKEND: NOT SECURE, FOR UI DEVELOPMENT ONLY.
//  Everything here runs in the browser, so anyone could change it. In production
//  these checks (roles, attendance, hours, QR validity) MUST run on your server.
//  No passwords are stored or checked: the demo "sign-in" just picks a demo persona.
// ============================================================================

const clone = (v) => structuredClone(v);
const wait = (ms = 350) => new Promise((r) => setTimeout(r, ms + Math.random() * 250));
const uid = (p) => `${p}-${Math.random().toString(36).slice(2, 8)}`;

const db = {
  users: clone(seedUsers),
  events: clone(seedEvents),
  regs: clone(seedRegs),
  att: clone(seedAtt),
  ann: clone(seedAnn),
  qr: new Map(), // code -> { eventId, expiresAt }
};

// Demo session persona (an id only, not a credential). In-memory + sessionStorage for refresh convenience.
const KEY = 'kj-demo-persona';
let sessionId = (() => { try { return sessionStorage.getItem(KEY); } catch { return null; } })();
const setSession = (id) => {
  sessionId = id;
  try { id ? sessionStorage.setItem(KEY, id) : sessionStorage.removeItem(KEY); } catch { /* ignore */ }
};

const publicUser = (u) => (u ? { id: u.id, role: u.role, name: u.name, email: u.email } : null);
const current = () => db.users.find((u) => u.id === sessionId) || null;
const requireUser = () => { const u = current(); if (!u) throw new ApiError(401, 'Please sign in to continue.'); return u; };
const requireAdmin = () => { const u = requireUser(); if (u.role !== 'admin') throw new ApiError(403, 'You do not have permission to do that.'); return u; };

const regCount = (eventId) => db.regs.filter((r) => r.eventId === eventId && ['registered', 'waitlist'].includes(r.status) && r.status !== 'cancelled').length;
const withCount = (e) => ({ ...e, registered: regCount(e.id) });
const hoursFor = (vid) => db.att.filter((a) => a.volunteerId === vid).reduce((s, a) => s + a.hours, 0);

export const mockApi = {
  auth: {
    async me() { await wait(200); return publicUser(current()); },
    async login({ email }) {
      await wait();
      const u = db.users.find((x) => x.email === String(email).trim().toLowerCase() && x.role === 'volunteer');
      if (!u) throw new ApiError(401, 'Invalid email or password.'); // generic on purpose
      setSession(u.id);
      return publicUser(u);
    },
    async adminLogin({ email }) {
      await wait();
      const u = db.users.find((x) => x.email === String(email).trim().toLowerCase() && x.role === 'admin');
      if (!u) throw new ApiError(401, 'Invalid email or password.');
      setSession(u.id);
      return publicUser(u);
    },
    async register(payload) {
      await wait(600);
      const email = String(payload.email).trim().toLowerCase();
      if (db.users.some((u) => u.email === email)) throw new ApiError(409, 'An account with this email already exists.');
      // role is ALWAYS volunteer, never read from the payload
      const u = { id: uid('u'), role: 'volunteer', name: payload.name, email, phone: payload.phone, city: payload.city, bio: '', skills: payload.skills || [], interests: payload.interests || [], availability: { mon: [], tue: [], wed: [], thu: [], fri: [], sat: [], sun: [] }, joinedAt: new Date().toISOString() };
      db.users.push(u);
      setSession(u.id);
      return publicUser(u);
    },
    async logout() { await wait(150); setSession(null); return null; },
  },

  profile: {
    async get() { await wait(); const u = requireUser(); const { role, ...rest } = clone(u); return { ...rest, totalHours: hoursFor(u.id) }; },
    async update(payload) {
      await wait(500); const u = requireUser();
      const allowed = ['name', 'phone', 'city', 'bio', 'skills', 'interests', 'availability'];
      allowed.forEach((k) => { if (k in payload) u[k] = payload[k]; }); // role/email are not editable here
      return clone(u);
    },
  },

  events: {
    async list({ q = '', category = '', status = '' } = {}) {
      await wait();
      const term = q.toLowerCase();
      return clone(db.events
        .filter((e) => (!term || `${e.title} ${e.ngo} ${e.location}`.toLowerCase().includes(term)) && (!category || e.category === category) && (!status || e.status === status))
        .sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt))
        .map(withCount));
    },
    async get(id) { await wait(); const e = db.events.find((x) => x.id === id); if (!e) throw new ApiError(404, 'Event not found.'); return withCount(e); },
    async create(payload) {
      await wait(500); requireAdmin();
      const e = { ...payload, id: uid('e'), status: 'upcoming' };
      db.events.push(e); return withCount(e);
    },
    async update(id, payload) {
      await wait(500); requireAdmin();
      const i = db.events.findIndex((x) => x.id === id); if (i < 0) throw new ApiError(404, 'Event not found.');
      db.events[i] = { ...db.events[i], ...payload, id }; return withCount(db.events[i]);
    },
    async remove(id) {
      await wait(400); requireAdmin();
      db.events = db.events.filter((e) => e.id !== id);
      db.regs = db.regs.filter((r) => r.eventId !== id); return null;
    },
  },

  registrations: {
    async mine() { await wait(); const u = requireUser(); return clone(db.regs.filter((r) => r.volunteerId === u.id)); },
    async register(eventId) {
      await wait(500); const u = requireUser();
      const e = db.events.find((x) => x.id === eventId); if (!e) throw new ApiError(404, 'Event not found.');
      if (e.status === 'completed') throw new ApiError(400, 'This event has already finished.');
      const existing = db.regs.find((r) => r.eventId === eventId && r.volunteerId === u.id && r.status !== 'cancelled');
      if (existing) throw new ApiError(409, 'You are already registered for this event.');
      const status = regCount(eventId) >= e.capacity ? 'waitlist' : 'registered';
      const r = { id: uid('r'), eventId, volunteerId: u.id, status, assigned: false, createdAt: new Date().toISOString() };
      db.regs.push(r); return clone(r);
    },
    async cancel(eventId) {
      await wait(400); const u = requireUser();
      const r = db.regs.find((x) => x.eventId === eventId && x.volunteerId === u.id && ['registered', 'waitlist'].includes(x.status));
      if (!r) throw new ApiError(404, 'Registration not found.'); r.status = 'cancelled'; r.assigned = false; return null;
    },
    async forEvent(eventId) {
      await wait(); requireAdmin();
      return clone(db.regs.filter((r) => r.eventId === eventId && r.status !== 'cancelled').map((r) => ({ ...r, volunteer: publicUser(db.users.find((u) => u.id === r.volunteerId)) })));
    },
    async all() {
      await wait(); requireAdmin();
      return clone(db.regs.filter((r) => r.status !== 'cancelled').map((r) => ({ ...r, volunteer: publicUser(db.users.find((u) => u.id === r.volunteerId)), eventTitle: db.events.find((e) => e.id === r.eventId)?.title })));
    },
    async assign(eventId, volunteerId) {
      await wait(350); requireAdmin();
      let r = db.regs.find((x) => x.eventId === eventId && x.volunteerId === volunteerId && x.status !== 'cancelled');
      if (!r) { r = { id: uid('r'), eventId, volunteerId, status: 'registered', assigned: true, createdAt: new Date().toISOString() }; db.regs.push(r); }
      r.assigned = true; r.status = 'registered'; return clone(r);
    },
    async unassign(eventId, volunteerId) {
      await wait(300); requireAdmin();
      const r = db.regs.find((x) => x.eventId === eventId && x.volunteerId === volunteerId && x.status !== 'cancelled'); if (r) r.assigned = false; return null;
    },
  },

  volunteers: {
    async list({ q = '' } = {}) {
      await wait(); requireAdmin();
      const t = q.toLowerCase();
      return clone(db.users.filter((u) => u.role === 'volunteer' && (!t || `${u.name} ${u.city} ${(u.skills || []).join(' ')}`.toLowerCase().includes(t)))
        .map((u) => ({ id: u.id, name: u.name, email: u.email, city: u.city, skills: u.skills, joinedAt: u.joinedAt, hours: hoursFor(u.id), events: db.att.filter((a) => a.volunteerId === u.id).length })));
    },
  },

  attendance: {
    // Demo of what the SERVER does: validate code expiry, match event, require registration, award hours.
    async checkIn(code) {
      await wait(500); const u = requireUser();
      const rec = db.qr.get(String(code).trim());
      if (!rec) throw new ApiError(400, 'This QR code is not valid.');
      if (rec.expiresAt < Date.now()) throw new ApiError(400, 'This QR code has expired. Ask the coordinator for a fresh one.');
      const e = db.events.find((x) => x.id === rec.eventId);
      const reg = db.regs.find((r) => r.eventId === rec.eventId && r.volunteerId === u.id && r.status === 'registered');
      if (!reg) throw new ApiError(403, 'You are not registered for this event.');
      if (db.att.some((a) => a.eventId === rec.eventId && a.volunteerId === u.id)) throw new ApiError(409, 'You have already checked in.');
      const a = { id: uid('a'), eventId: e.id, volunteerId: u.id, checkedInAt: new Date().toISOString(), hours: e.hours };
      db.att.push(a); return { ...clone(a), eventTitle: e.title };
    },
    async mine() {
      await wait(); const u = requireUser();
      return clone(db.att.filter((a) => a.volunteerId === u.id).map((a) => ({ ...a, event: db.events.find((e) => e.id === a.eventId) })).sort((x, y) => new Date(y.checkedInAt) - new Date(x.checkedInAt)));
    },
    async generateQr(eventId) {
      await wait(300); requireAdmin();
      const code = `KJ-${eventId.toUpperCase()}-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
      const expiresAt = Date.now() + 15 * 60 * 1000;
      db.qr.set(code, { eventId, expiresAt });
      return { code, expiresAt };
    },
    async forEvent(eventId) {
      await wait(); requireAdmin();
      const regs = db.regs.filter((r) => r.eventId === eventId && r.status === 'registered');
      return clone(regs.map((r) => {
        const a = db.att.find((x) => x.eventId === eventId && x.volunteerId === r.volunteerId);
        return { volunteer: publicUser(db.users.find((u) => u.id === r.volunteerId)), checkedInAt: a?.checkedInAt || null, hours: a?.hours || 0 };
      }));
    },
  },

  stats: {
    async mine() {
      await wait(); const u = requireUser();
      const mine = db.att.filter((a) => a.volunteerId === u.id);
      const regs = db.regs.filter((r) => r.volunteerId === u.id && r.status === 'registered');
      const upcoming = regs.filter((r) => db.events.find((e) => e.id === r.eventId)?.status === 'upcoming').length;
      const byCat = {};
      mine.forEach((a) => { const c = db.events.find((e) => e.id === a.eventId)?.category; if (c) byCat[c] = (byCat[c] || 0) + a.hours; });
      return { totalHours: hoursFor(u.id), eventsAttended: mine.length, upcoming, certificates: mine.length, goalHours: 40, byCategory: Object.entries(byCat).map(([label, value]) => ({ label, value })) };
    },
    async admin() {
      await wait(); requireAdmin();
      const vols = db.users.filter((u) => u.role === 'volunteer');
      const upcoming = db.events.filter((e) => e.status === 'upcoming');
      return {
        volunteers: vols.length, activeEvents: upcoming.length,
        totalHours: db.att.reduce((s, a) => s + a.hours, 0) + 1400,
        registrations: db.regs.filter((r) => r.status === 'registered').length,
        newThisMonth: vols.filter((v) => new Date(v.joinedAt) > new Date('2026-10-29')).length,
        monthlyHours,
        topEvents: upcoming.map((e) => ({ label: e.title, value: regCount(e.id), capacity: e.capacity })).sort((a, b) => b.value - a.value).slice(0, 5),
      };
    },
    async reports() {
      await wait(); requireAdmin();
      const cats = {};
      db.events.forEach((e) => { cats[e.category] = (cats[e.category] || 0) + regCount(e.id); });
      const completed = db.events.filter((e) => e.status === 'completed');
      const rows = completed.map((e) => {
        const registered = db.regs.filter((r) => r.eventId === e.id && ['registered', 'no-show'].includes(r.status)).length;
        const attended = db.att.filter((a) => a.eventId === e.id).length;
        return { id: e.id, title: e.title, ngo: e.ngo, date: e.startsAt, registered, attended, hours: db.att.filter((a) => a.eventId === e.id).reduce((s, a) => s + a.hours, 0) };
      });
      return { byCategory: Object.entries(cats).map(([label, value]) => ({ label, value })), monthlyHours, rows };
    },
  },

  certificates: {
    async mine() {
      await wait(); const u = requireUser();
      return clone(db.att.filter((a) => a.volunteerId === u.id).map((a) => { const e = db.events.find((x) => x.id === a.eventId); return { id: `c-${a.id}`, eventTitle: e.title, ngo: e.ngo, date: e.startsAt, hours: a.hours, volunteerName: u.name }; }));
    },
    downloadUrl: () => null, // demo mode builds the certificate in the browser; real mode uses a server PDF
  },

  announcements: {
    async list() { await wait(250); return clone([...db.ann].sort((a, b) => Number(b.pinned) - Number(a.pinned) || new Date(b.createdAt) - new Date(a.createdAt))); },
    async create(p) { await wait(400); const u = requireAdmin(); const n = { ...p, id: uid('n'), createdAt: new Date().toISOString(), author: u.name }; db.ann.unshift(n); return clone(n); },
    async remove(id) { await wait(300); requireAdmin(); db.ann = db.ann.filter((a) => a.id !== id); return null; },
  },
};
