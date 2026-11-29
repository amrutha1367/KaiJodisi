import { AlertTriangle, FlaskConical, Inbox, Loader2, RotateCw } from 'lucide-react';
import Button from './Button';
import { DEMO_MODE } from '../../config/env';

export function Spinner({ label = 'Loading' }) {
  return (
    <div role="status" className="flex items-center gap-3 text-sage">
      <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
      <span className="text-sm">{label}…</span>
    </div>
  );
}

export const Skeleton = ({ className = '' }) => <div className={`animate-pulse rounded-xl bg-cream-300/60 ${className}`} aria-hidden />;

export function CardSkeletons({ count = 3, height = 'h-64' }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Loading content">
      {Array.from({ length: count }).map((_, i) => <Skeleton key={i} className={height} />)}
    </div>
  );
}

export function EmptyState({ icon: Icon = Inbox, title, text, action }) {
  return (
    <div className="card grid place-items-center px-6 py-14 text-center">
      <span className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-sage-100 text-sage"><Icon className="h-6 w-6" /></span>
      <h3 className="text-lg">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-sm text-ink/60">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <div role="alert" className="card grid place-items-center border-[#9B3B32]/20 px-6 py-12 text-center">
      <span className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-[#9B3B32]/10 text-[#9B3B32]"><AlertTriangle className="h-6 w-6" /></span>
      <h3 className="text-lg">We couldn’t load this</h3>
      <p className="mt-1 max-w-sm text-sm text-ink/60">{error?.message || 'Something went wrong. Please try again.'}</p>
      {onRetry && <Button variant="outline" size="sm" icon={RotateCw} onClick={onRetry} className="mt-5">Try again</Button>}
    </div>
  );
}

export function Alert({ tone = 'info', children }) {
  const tones = {
    info: 'border-sage/30 bg-sage-100 text-forest',
    error: 'border-[#9B3B32]/30 bg-[#9B3B32]/10 text-[#7d2f28]',
    warn: 'border-gold/50 bg-gold-100 text-[#7a5a22]',
    success: 'border-sage/40 bg-sage-100 text-forest',
  };
  return <div role={tone === 'error' ? 'alert' : 'status'} className={`rounded-xl border px-4 py-3 text-sm ${tones[tone]}`}>{children}</div>;
}

// Shown everywhere in demo mode so nobody mistakes the mock backend for real security.
export function DemoBanner() {
  if (!DEMO_MODE) return null;
  return (
    <div className="flex items-start gap-2 bg-gold-100 px-4 py-2 text-xs text-[#6b4f1d] sm:items-center sm:justify-center">
      <FlaskConical className="mt-0.5 h-3.5 w-3.5 shrink-0 sm:mt-0" aria-hidden />
      <span>
        <strong>Demo mode:</strong> sample data, in-browser fake login. Not real authentication, attendance or authorization. Connect a secured backend before going live.
      </span>
    </div>
  );
}
