export const fmtDate = (iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(iso).toLocaleDateString('en-IN', opts);

export const fmtDay = (iso) => new Date(iso).toLocaleDateString('en-IN', { day: '2-digit' });
export const fmtMonth = (iso) => new Date(iso).toLocaleDateString('en-IN', { month: 'short' });
export const fmtWeekday = (iso) => new Date(iso).toLocaleDateString('en-IN', { weekday: 'long' });

export const fmtTime = (iso) =>
  new Date(iso).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });

export const fmtHours = (h) => `${Number(h).toFixed(h % 1 ? 1 : 0)} hr${h === 1 ? '' : 's'}`;

export const initials = (name = '') =>
  name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');

export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

export const downloadBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
