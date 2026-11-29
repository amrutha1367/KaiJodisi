import { CalendarClock, Clock, MapPin, Users } from 'lucide-react';
import Modal from '../ui/Modal';
import { Badge } from '../ui/Cards';
import { fmtDate, fmtTime } from '../../utils/format';

export default function EventDetail({ event, onClose, footer }) {
  if (!event) return null;
  return (
    <Modal open onClose={onClose} title={event.title} size="md" footer={footer}>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Badge tone="gold">{event.category}</Badge><Badge tone="cream">{event.ngo}</Badge>
        {event.status === 'completed' && <Badge tone="cream">Completed</Badge>}
      </div>
      <p className="whitespace-pre-line text-sm leading-relaxed text-ink/80">{event.description}</p>
      <dl className="mt-6 grid gap-4 rounded-2xl bg-white p-4 text-sm sm:grid-cols-2">
        <div className="flex gap-3"><CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-sage" /><div><dt className="text-xs text-ink/50">When</dt><dd className="font-medium text-forest">{fmtDate(event.startsAt, { weekday: 'short', day: 'numeric', month: 'long' })}<br />{fmtTime(event.startsAt)} – {fmtTime(event.endsAt)}</dd></div></div>
        <div className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" /><div><dt className="text-xs text-ink/50">Where</dt><dd className="font-medium text-forest">{event.location}</dd></div></div>
        <div className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-sage" /><div><dt className="text-xs text-ink/50">Hours you can earn</dt><dd className="font-medium text-forest">{event.hours} hours (verified after check-in)</dd></div></div>
        <div className="flex gap-3"><Users className="mt-0.5 h-4 w-4 shrink-0 text-sage" /><div><dt className="text-xs text-ink/50">Volunteers</dt><dd className="font-medium text-forest">{event.registered} of {event.capacity}</dd></div></div>
      </dl>
      {event.skills?.length > 0 && (
        <div className="mt-5"><p className="mb-2 text-xs text-ink/50">Helpful skills</p><div className="flex flex-wrap gap-2">{event.skills.map((s) => <Badge key={s} tone="sage">{s}</Badge>)}</div></div>
      )}
    </Modal>
  );
}
