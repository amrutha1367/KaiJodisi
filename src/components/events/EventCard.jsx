import { CalendarClock, Clock, MapPin, Users } from 'lucide-react';
import { Badge } from '../ui/Cards';
import { CATEGORY_TONE } from '../../data/constants';
import { fmtDay, fmtMonth, fmtTime, fmtWeekday } from '../../utils/format';

// All text fields render as plain React text (auto-escaped), so event data from admins/users cannot inject HTML.
export default function EventCard({ event, status, onOpen, actions, index = 0 }) {
  const tone = CATEGORY_TONE[event.category] || CATEGORY_TONE.Community;
  const left = Math.max(event.capacity - event.registered, 0);
  const full = left === 0;
  const fill = Math.min(100, (event.registered / event.capacity) * 100);

  return (
    <article className="card group flex animate-rise flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift" style={{ animationDelay: `${Math.min(index, 8) * 50}ms` }}>
      <div className="h-1.5" style={{ background: tone.bar }} aria-hidden />
      <button type="button" onClick={() => onOpen?.(event)} className="flex flex-1 flex-col p-5 text-left focus-visible:rounded-t-xl2">
        <div className="flex items-start gap-4">
          <div className="grid h-16 w-14 shrink-0 place-items-center rounded-2xl bg-forest text-cream" aria-hidden>
            <div className="text-center leading-none"><div className="text-xl font-semibold">{fmtDay(event.startsAt)}</div><div className="mt-1 text-[10px] uppercase tracking-widest text-gold">{fmtMonth(event.startsAt)}</div></div>
          </div>
          <div className="min-w-0">
            <Badge className={`${tone.bg} ${tone.fg}`}>{event.category}</Badge>
            <h3 className="mt-2 line-clamp-2 text-base leading-snug transition group-hover:text-sage">{event.title}</h3>
            <p className="mt-0.5 truncate text-xs text-ink/55">{event.ngo}</p>
          </div>
        </div>
        <ul className="mt-5 space-y-2 text-sm text-ink/70">
          <li className="flex items-center gap-2"><CalendarClock className="h-4 w-4 text-sage" aria-hidden />{fmtWeekday(event.startsAt)}, {fmtTime(event.startsAt)} – {fmtTime(event.endsAt)}</li>
          <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-sage" aria-hidden /><span className="truncate">{event.location}</span></li>
          <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-sage" aria-hidden />{event.hours} volunteering hours</li>
        </ul>
        <div className="mt-5">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 text-ink/60"><Users className="h-3.5 w-3.5" aria-hidden />{event.registered} / {event.capacity} joined</span>
            {event.status === 'completed' ? <span className="text-ink/50">Completed</span> : <span className={full ? 'font-medium text-gold-600' : 'text-sage'}>{full ? 'Waitlist open' : `${left} spots left`}</span>}
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-cream-300/70"><div className="h-full rounded-full bg-sage transition-all duration-700" style={{ width: `${fill}%` }} /></div>
        </div>
      </button>
      <div className="flex items-center justify-between gap-2 border-t border-cream-300/60 px-5 py-3">
        <div>{status}</div>
        <div className="flex gap-2">{actions}</div>
      </div>
    </article>
  );
}
