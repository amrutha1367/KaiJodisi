import { initials } from '../../utils/format';

export function StatCard({ icon: Icon, label, value, sub, tone = 'sage', delay = 0 }) {
  const tones = {
    sage: 'bg-sage-100 text-sage',
    gold: 'bg-gold-100 text-gold-600',
    forest: 'bg-forest text-gold',
  };
  return (
    <div className="card animate-rise p-5 transition hover:-translate-y-0.5 hover:shadow-lift" style={{ animationDelay: `${delay}ms` }}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-ink/60">{label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-forest">{value}</p>
        </div>
        <span className={`grid h-11 w-11 place-items-center rounded-2xl ${tones[tone]}`}><Icon className="h-5 w-5" aria-hidden /></span>
      </div>
      {sub && <p className="mt-3 text-xs text-ink/55">{sub}</p>}
    </div>
  );
}

export function Badge({ children, tone = 'sage', className = '' }) {
  const tones = {
    sage: 'bg-sage-100 text-forest',
    gold: 'bg-gold-100 text-[#7a5a22]',
    forest: 'bg-forest text-cream',
    cream: 'bg-cream-200 text-forest',
    red: 'bg-[#9B3B32]/10 text-[#7d2f28]',
  };
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${tones[tone]} ${className}`}>{children}</span>;
}

export function Avatar({ name, size = 40 }) {
  return (
    <span aria-hidden style={{ width: size, height: size, fontSize: size * 0.38 }} className="grid shrink-0 place-items-center rounded-full bg-sage font-semibold text-white">
      {initials(name)}
    </span>
  );
}

export function ProgressBar({ value, max = 100, label }) {
  const p = Math.min(100, Math.round((value / max) * 100));
  return (
    <div>
      <div className="h-2.5 overflow-hidden rounded-full bg-cream-300/70" role="progressbar" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div className="h-full rounded-full bg-gradient-to-r from-sage to-gold transition-all duration-700" style={{ width: `${p}%` }} />
      </div>
    </div>
  );
}

export function PageHeader({ title, subtitle, actions, eyebrow }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="mb-1 text-xs font-medium uppercase tracking-[0.18em] text-sage">{eyebrow}</p>}
        <h1 className="text-2xl sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 max-w-2xl text-sm text-ink/60">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}

export function Tabs({ tabs, value, onChange }) {
  return (
    <div role="tablist" className="inline-flex rounded-full bg-cream-200 p-1">
      {tabs.map(([k, l]) => (
        <button key={k} role="tab" aria-selected={value === k} onClick={() => onChange(k)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${value === k ? 'bg-white text-forest shadow-sm' : 'text-ink/60 hover:text-forest'}`}>
          {l}
        </button>
      ))}
    </div>
  );
}
