// Input hygiene helpers. These improve UX and reduce junk, but they are NOT a security boundary:
// the backend must validate and sanitise everything again.
// XSS rule for this codebase: render user content only as React text (auto-escaped).
// Never use dangerouslySetInnerHTML, innerHTML or eval with user data.

// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function cleanText(value, maxLength = 200) {
  return String(value ?? '')
    .replace(CONTROL_CHARS, '')
    .replace(/[<>]/g, '') // strip angle brackets from plain-text fields
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function cleanMultiline(value, maxLength = 1000) {
  return String(value ?? '')
    .replace(CONTROL_CHARS, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && v.length <= 254;
export const isPhone = (v) => /^[+]?[\d\s-]{8,15}$/.test(v);

export function passwordIssues(pw) {
  const issues = [];
  if (pw.length < 10) issues.push('At least 10 characters');
  if (!/[a-z]/.test(pw)) issues.push('One lowercase letter');
  if (!/[A-Z]/.test(pw)) issues.push('One uppercase letter');
  if (!/\d/.test(pw)) issues.push('One number');
  return issues;
}

// Only allow http(s) links, blocks javascript: and data: URLs.
export function safeUrl(url) {
  try {
    const u = new URL(url);
    return ['http:', 'https:'].includes(u.protocol) ? u.href : null;
  } catch {
    return null;
  }
}

// After login, only follow same-site relative paths (prevents open-redirect abuse).
export function safeRedirect(path, fallback = '/') {
  return typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') ? path : fallback;
}
