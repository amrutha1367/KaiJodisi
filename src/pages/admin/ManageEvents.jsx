import { useState } from 'react';
import { CalendarX2, Pencil, Plus, Trash2 } from 'lucide-react';
import { Badge, PageHeader } from '../../components/ui/Cards';
import Button from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/Modal';
import { CardSkeletons, EmptyState, ErrorState } from '../../components/ui/Feedback';
import { useToast } from '../../components/ui/Toast';
import EventCard from '../../components/events/EventCard';
import EventDetail from '../../components/events/EventDetail';
import EventFilters from '../../components/events/EventFilters';
import EventForm from '../../components/events/EventForm';
import { useAsync, useDebounced } from '../../hooks/useAsync';
import { api } from '../../services/api';

export default function ManageEvents() {
  const toast = useToast();
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [form, setForm] = useState(null); // null | 'new' | event
  const [del, setDel] = useState(null);
  const [view, setView] = useState(null);
  const [busy, setBusy] = useState(false);
  const dq = useDebounced(q);
  const events = useAsync(() => api.events.list({ q: dq, category, status }), [dq, category, status]);

  const save = async (payload) => {
    try {
      if (form === 'new') await api.events.create(payload); else await api.events.update(form.id, payload);
      toast(form === 'new' ? 'Event created.' : 'Event updated.');
      setForm(null); events.reload();
    } catch (ex) { toast(ex.message, 'error'); }
  };

  const remove = async () => {
    setBusy(true);
    try { await api.events.remove(del.id); toast('Event deleted.', 'info'); setDel(null); events.reload(); }
    catch (ex) { toast(ex.message, 'error'); } finally { setBusy(false); }
  };

  return (
    <>
      <PageHeader eyebrow="Events" title="Manage events" subtitle="Create, edit and retire events. The server re-validates every change."
        actions={<Button icon={Plus} onClick={() => setForm('new')}>New event</Button>} />
      <EventFilters {...{ q, setQ, category, setCategory, status, setStatus }} />
      {events.error ? <ErrorState error={events.error} onRetry={events.reload} />
        : events.loading ? <CardSkeletons count={6} height="h-72" />
        : events.data.length === 0 ? <EmptyState icon={CalendarX2} title="No events found" text="Create your first event to start receiving registrations." action={<Button size="sm" icon={Plus} onClick={() => setForm('new')}>New event</Button>} />
        : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {events.data.map((e, i) => (
              <EventCard key={e.id} event={e} index={i} onOpen={setView}
                status={<Badge tone={e.status === 'completed' ? 'cream' : 'sage'}>{e.status === 'completed' ? 'Completed' : 'Upcoming'}</Badge>}
                actions={<>
                  <Button size="sm" variant="outline" icon={Pencil} onClick={() => setForm(e)} aria-label={`Edit ${e.title}`}>Edit</Button>
                  <Button size="sm" variant="danger" icon={Trash2} onClick={() => setDel(e)} aria-label={`Delete ${e.title}`} />
                </>} />
            ))}
          </div>
        )}
      {form && <EventForm event={form === 'new' ? null : form} onClose={() => setForm(null)} onSave={save} />}
      <EventDetail event={view} onClose={() => setView(null)} />
      <ConfirmDialog open={!!del} onClose={() => setDel(null)} onConfirm={remove} loading={busy} danger confirmLabel="Delete event"
        title="Delete this event?" message={`“${del?.title}” and all of its registrations will be removed. This cannot be undone.`} />
    </>
  );
}
