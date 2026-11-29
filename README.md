<<<<<<< HEAD
# KaiJodi: Joining Hands, Creating Impact

React + Vite + Tailwind frontend for an NGO volunteer management system, with separate **Volunteer** and **Coordinator (admin)** experiences.

> **Demo mode is ON by default.** The app runs against an in-browser fake backend with sample data. The demo login, QR check-in, role guards and certificates are **not secure** and exist only so you can click through the UI. Do not deploy demo mode.

## Run it

```bash
npm install
npm run dev          # http://localhost:5173 (demo mode)
npm run build        # production bundle in dist/
```

Demo sign-in: open `/login`, press **Demo volunteer** or **Demo coordinator**, then **Sign in** (the password is ignored in demo mode).

To test QR check-in in the demo: sign in as the coordinator, open **Attendance**, generate a QR for an event the demo volunteer (Meera) joined (e.g. *Lake Clean-up Sunday*), copy the code under the QR, then paste it on the volunteer's **Check in** page. Demo state lives in memory and resets on reload.

## Connect a real backend

1. Create `.env.production` with `VITE_DEMO_MODE=false` (and optionally `VITE_API_BASE=/api`).
2. Serve the frontend and API from the **same site** (reverse proxy `/api`) so SameSite cookies work.
3. Implement the endpoints below. Every call is already wired in `src/services/realApi.js`.

### API contract

| Area | Endpoint | Notes |
|---|---|---|
| Auth | `POST /auth/login`, `POST /auth/admin/login`, `POST /auth/logout`, `GET /auth/me` | Sets/clears HttpOnly cookie. `me` returns `{id,name,email,role}` |
| | `POST /auth/register` | Ignore any `role` in the body. Always create `volunteer` |
| Profile | `GET/PATCH /me/profile` | Allow-list editable fields; never email/role |
| Events | `GET /events`, `GET /events/:id` | Query: `q`, `category`, `status` |
| | `POST/PUT/DELETE /admin/events[/:id]` | **Admin only** |
| Registration | `GET /me/registrations`, `POST/DELETE /events/:id/register` | Server enforces capacity/waitlist |
| | `GET /admin/registrations`, `POST/DELETE /admin/events/:id/assignments[/:volunteerId]` | **Admin only** |
| Volunteers | `GET /admin/volunteers` | **Admin only** |
| Attendance | `POST /attendance/check-in` body `{code}` | Server validates code, expiry, event, registration, duplicates, **and computes hours** |
| | `POST /admin/events/:id/qr` | Returns `{code, expiresAt}`, signed, single-event, short-lived |
| | `GET /me/attendance`, `GET /admin/events/:id/attendance` | |
| Stats | `GET /me/stats`, `GET /admin/stats`, `GET /admin/reports` | Computed from server records |
| Certificates | `GET /me/certificates`, `GET /me/certificates/:id/download` | Download should be a server-rendered, signed PDF |
| Announcements | `GET /announcements`, `POST/DELETE /admin/announcements[/:id]` | Writes are **admin only** |

Errors: `401` (not signed in), `403` (wrong role), `409` (conflict), `429` (rate limited). Body: `{ "message": "..." }`.

## Security checklist

**Done in the frontend**
- No passwords, API keys or secrets in code; no tokens in `localStorage`/`sessionStorage`. Session = HttpOnly cookie handled by the server.
- `credentials: 'include'` + CSRF double-submit header (`X-CSRF-Token`) on state-changing requests.
- Registration never sends or lets the user choose a role. The login tab only picks the endpoint; the server assigns the role.
- Role-based route guards (`src/routes/guards.jsx`) and global 401 handling.
- Attendance sends only the scanned code. Hours and attendance are never sent from the browser.
- All user content is rendered as React text (auto-escaped). No `dangerouslySetInnerHTML`. Inputs are length-limited and cleaned (`src/utils/validation.js`). URLs/redirects are checked (`safeUrl`, `safeRedirect`). CSV export neutralises formula injection.
- Generic login errors (no account enumeration). Passwords are cleared from state after submit.
- Public user object only (`id,name,email,role`); no sensitive data cached in the browser.

**You must do on the backend / hosting (a frontend cannot do these)**
- Authenticate and authorise **every** request. Route guards here are only UX.
- Cookies: `HttpOnly; Secure; SameSite=Lax/Strict`, short expiry, rotate on login. Verify the CSRF token.
- Hash passwords (Argon2id/bcrypt), rate-limit and lock out brute force, consider MFA for admins. Create admin accounts out-of-band, never through public registration.
- Validate and sanitise all input again; use parameterised queries.
- Sign QR codes (e.g. HMAC), bind to one event, expire in minutes, and check that the volunteer is registered, within the event window, and not already checked in. Award hours server-side.
- HTTPS everywhere + HSTS. Send security headers: strict `Content-Security-Policy`, `X-Content-Type-Options`, `Frame-Options/frame-ancestors`, `Referrer-Policy`.
- Strict CORS allow-list; audit logging for admin actions; dependency scanning (`npm audit`).

## Structure

```
src/
  components/  brand/ ui/ layout/ events/ attendance/ certificates/
  pages/       Landing, Login, Register, Events, StatusPages (403/404)
               volunteer/  Dashboard, Profile, Attendance, History
               admin/      Dashboard, ManageEvents, Volunteers, AdminAttendance, Reports, Announcements
  services/    api.js (switch) · apiClient.js (fetch+CSRF) · realApi.js · mockApi.js (DEMO)
  context/     AuthContext     routes/ guards     hooks/ useAsync
  data/        mockData (demo only), constants     utils/ validation, format
  config/      env.js
```

## Notes
- QR camera scanning uses the browser `BarcodeDetector` API (Chrome/Edge/Android). Other browsers fall back to manual code entry.
- The logo is `public/logo.png` (extracted from the supplied image). Replace it with a vector file for sharper printing.
=======
# KaiJodi
A web-based platform designed to simplify NGO volunteer management and strengthen community collaboration through technology.
>>>>>>> ef9a651ae391492544f3acfcc996ab804c6482fe
