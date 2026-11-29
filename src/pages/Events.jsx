import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarX2, Check } from 'lucide-react';
import Button from '../components/ui/Button';
import { Badge, PageHeader } from '../components/ui/Cards';
import { ConfirmDialog } from '../components/ui/Modal';
import { CardSkeletons, EmptyState, ErrorState } from '../components/ui/Feedback';
import { useToast } from '../components/ui/Toast';
import EventCard from '../components/events/EventCard';
import EventDetail from '../components/events/EventDetail';
import EventFilters from '../components/events/EventFilters';
import { useAuth } from '../context/AuthContext';
import { useAsync, useDebounced } from '../hooks/useAsync';
import { api } from '../services/api';

// One events page used by visitors (public) and volunteers. Admins manage events on /admin/events.
export default function Events({ embedded = false }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('upcoming');
  const [selected, setSelected] = useState(null);
  const [cancelFor, setCancelFor] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const dq = useDebounced(q);

  const isVolunteer = user?.role === 'volunteer';
  const events = useAsync(() => api.events.list({ q: dq, category, status }), [dq, category, status]);
  const regs = useAsync(() => (isVolunteer ? api.registrations.mine() : Promise.resolve([])), [isVolunteer]);

  const myStatus = useMemo(() => {
    const m = {};
    (regs.data || []).forEach((r) => { if (['registered', 'waitlist'].includes(r.status)) m[r.eventId] = r.status; });
    return m;
  }, [regs.data]);

  const join = async (event) => {
    if (!user) return navigate('/login', { state: { from: '/volunteer/events' } });
    setBusyId(event.id);
    try {
      const r = await api.registrations.register(event.id);
      toast(r.status === 'waitlist' ? 'Event is full, you are on the waitlist.' : `You’re in! See you at ${event.title}.`);
      await Promise.all([regs.reload(), events.reload()]);
      setSelected(null);
    } catch (ex) { toast(ex.message, 'error'); } finally { setBusyId(null); }
  };

  const cancel = async () => {
    setBusyId(cancelFor.id);
    try {
      await api.registrations.cancel(cancelFor.id);
      toast('Registration cancelled.', 'info');
      await Promise.all([regs.reload(), events.reload()]);
      setCancelFor(null); setSelected(null);
    } catch (ex) { toast(ex.message, 'error'); } finally { setBusyId(null); }
  };

  const actionsFor = (e) => {
    if (user && !isVolunteer) return null; // admins don't register as volunteers
    if (e.status === 'completed') return <Badge tone="cream">Completed</Badge>;
    if (myStatus[e.id]) return <Button size="sm" variant="outline" onClick={() => setCancelFor(e)} loading={busyId === e.id}>Cancel</Button>;
    return <Button size="sm" onClick={() => join(e)} loading={busyId === e.id}>{user ? 'Register' : 'Sign in to join'}</Button>;
  };
  const statusFor = (e) => myStatus[e.id]
    ? <Badge tone={myStatus[e.id] === 'waitlist' ? 'gold' : 'sage'}><Check className="h-3 w-3" />{myStatus[e.id] === 'waitlist' ? 'Waitlisted' : 'Registered'}</Badge>
    : <span className="text-xs text-ink/50">{e.hours} hrs</span>;

  const body = (
    <>
      <PageHeader eyebrow="Opportunities" title="Find your next event" subtitle="Search by cause, NGO or place, and join with a single tap." />
      <EventFilters {...{ q, setQ, category, setCategory, status, setStatus }} />
      {events.error ? <ErrorState error={events.error} onRetry={events.reload} />
        : events.loading ? <CardSkeletons count={6} height="h-72" />
        : events.data.length === 0 ? <EmptyState icon={CalendarX2} title="No events match" text="Try a different search or clear the filters." action={<Button variant="outline" size="sm" onClick={() => { setQ(''); setCategory(''); setStatus(''); }}>Clear filters</Button>} />
        : (
          <>
            <p className="mb-4 text-sm text-ink/55" aria-live="polite">{events.data.length} event{events.data.length === 1 ? '' : 's'} found</p>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {events.data.map((e, i) => <EventCard key={e.id} event={e} index={i} onOpen={setSelected} status={statusFor(e)} actions={actionsFor(e)} />)}
            </div>
          </>
        )}
      <EventDetail event={selected} onClose={() => setSelected(null)} footer={selected && actionsFor(selected)} />
      <ConfirmDialog open={!!cancelFor} onClose={() => setCancelFor(null)} onConfirm={cancel} loading={!!busyId} danger
        title="Cancel your registration?" message={`You will give up your spot at “${cancelFor?.title}”. You can register again if spots remain.`} confirmLabel="Yes, cancel" />
    </>
  );

  return embedded ? body : <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">{body}</div>;
}
