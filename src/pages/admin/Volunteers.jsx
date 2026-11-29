import { useMemo, useState } from 'react';
import { UserCheck, UserMinus, UserPlus } from 'lucide-react';
import { Avatar, Badge, PageHeader, Tabs } from '../../components/ui/Cards';
import Button from '../../components/ui/Button';
import Modal, { ConfirmDialog } from '../../components/ui/Modal';
import { SearchBar, Select } from '../../components/ui/Fields';
import { EmptyState, ErrorState, Skeleton } from '../../components/ui/Feedback';
import { useToast } from '../../components/ui/Toast';
import { useAsync, useDebounced } from '../../hooks/useAsync';
import { api } from '../../services/api';
import { fmtDate } from '../../utils/format';

export default function Volunteers() {
  const toast = useToast();
  const [tab, setTab] = useState('registrations');
  const [q, setQ] = useState('');
  const dq = useDebounced(q);
  const [eventFilter, setEventFilter] = useState('');
  const [assign, setAssign] = useState(null); // event being assigned for
  const [remove, setRemove] = useState(null);
  const [busy, setBusy] = useState(false);

  const vols = useAsync(() => api.volunteers.list({ q: dq }), [dq]);
  const regs = useAsync(() => api.registrations.all(), []);
  const events = useAsync(() => api.events.list({ status: 'upcoming' }), []);

  const filteredRegs = useMemo(() => (regs.data || []).filter((r) => (!eventFilter || r.eventId === eventFilter) && (events.data || []).some((e) => e.id === r.eventId) && (!dq || r.volunteer.name.toLowerCase().includes(dq.toLowerCase()))), [regs.data, events.data, eventFilter, dq]);

  const act = async (fn, msg) => {
    setBusy(true);
    try { await fn(); toast(msg); await regs.reload(); } catch (ex) { toast(ex.message, 'error'); } finally { setBusy(false); }
  };

  return (
    <>
      <PageHeader eyebrow="People" title="Volunteers & registrations" subtitle="See who has joined, confirm registrations and assign people to events."
        actions={<Button icon={UserPlus} onClick={() => setAssign(events.data?.[0] || null)} disabled={!events.data?.length}>Assign volunteers</Button>} />
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Tabs tabs={[['registrations', 'Registrations'], ['directory', 'Volunteer directory']]} value={tab} onChange={setTab} />
        <SearchBar value={q} onChange={setQ} placeholder="Search volunteers" className="min-w-[220px] flex-1 sm:max-w-xs" />
        {tab === 'registrations' && (
          <select aria-label="Filter by event" value={eventFilter} onChange={(e) => setEventFilter(e.target.value)} className="input w-full rounded-full sm:w-64">
            <option value="">All upcoming events</option>{(events.data || []).map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}
          </select>
        )}
      </div>

      {tab === 'registrations' ? (
        regs.error ? <ErrorState error={regs.error} onRetry={regs.reload} /> : regs.loading ? <Skeleton className="h-64" /> :
        filteredRegs.length === 0 ? <EmptyState title="No registrations" text="Nobody matches this filter yet." /> : (
          <div className="card overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-cream text-xs uppercase tracking-wide text-sage"><tr><th className="px-6 py-3">Volunteer</th><th className="px-4 py-3">Event</th><th className="px-4 py-3">Registered</th><th className="px-4 py-3">Status</th><th className="px-6 py-3 text-right">Assignment</th></tr></thead>
              <tbody className="divide-y divide-cream-300/60">
                {filteredRegs.map((r) => (
                  <tr key={r.id} className="hover:bg-cream/60">
                    <td className="px-6 py-3"><div className="flex items-center gap-3"><Avatar name={r.volunteer.name} size={34} /><div><p className="font-medium text-forest">{r.volunteer.name}</p><p className="text-xs text-ink/50">{r.volunteer.email}</p></div></div></td>
                    <td className="px-4 py-3 text-ink/75">{r.eventTitle}</td>
                    <td className="px-4 py-3 text-ink/60">{fmtDate(r.createdAt)}</td>
                    <td className="px-4 py-3">{r.status === 'waitlist' ? <Badge tone="gold">Waitlist</Badge> : <Badge tone="sage">Registered</Badge>}</td>
                    <td className="px-6 py-3 text-right">
                      {r.assigned
                        ? <Button size="sm" variant="outline" icon={UserMinus} onClick={() => setRemove(r)}>Unassign</Button>
                        : <Button size="sm" icon={UserCheck} loading={busy} onClick={() => act(() => api.registrations.assign(r.eventId, r.volunteerId), `${r.volunteer.name} assigned.`)}>Assign</Button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : (
        vols.error ? <ErrorState error={vols.error} onRetry={vols.reload} /> : vols.loading ? <Skeleton className="h-64" /> :
        vols.data.length === 0 ? <EmptyState title="No volunteers found" /> : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {vols.data.map((v) => (
              <article key={v.id} className="card p-5">
                <div className="flex items-center gap-3"><Avatar name={v.name} size={44} /><div className="min-w-0"><p className="truncate font-medium text-forest">{v.name}</p><p className="truncate text-xs text-ink/50">{v.city || '—'} · joined {fmtDate(v.joinedAt, { month: 'short', year: 'numeric' })}</p></div></div>
                <div className="mt-4 flex flex-wrap gap-1.5">{(v.skills || []).map((s) => <Badge key={s} tone="cream">{s}</Badge>)}</div>
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-cream-300/60 pt-4 text-center"><div><p className="text-xl font-semibold text-forest">{v.hours}</p><p className="text-xs text-ink/50">verified hrs</p></div><div><p className="text-xl font-semibold text-forest">{v.events}</p><p className="text-xs text-ink/50">events</p></div></div>
              </article>
            ))}
          </div>
        )
      )}

      <AssignModal event={assign} events={events.data || []} volunteers={vols.data || []} regs={regs.data || []} onChangeEvent={setAssign} onClose={() => setAssign(null)}
        onAssign={(vid, name) => act(() => api.registrations.assign(assign.id, vid), `${name} assigned.`)} busy={busy} />
      <ConfirmDialog open={!!remove} onClose={() => setRemove(null)} loading={busy} confirmLabel="Unassign" danger title="Remove assignment?"
        message={`${remove?.volunteer.name} stays registered, but will no longer be assigned to “${remove?.eventTitle}”.`}
        onConfirm={() => act(() => api.registrations.unassign(remove.eventId, remove.volunteerId), 'Assignment removed.').then(() => setRemove(null))} />
    </>
  );
}

function AssignModal({ event, events, volunteers, regs, onChangeEvent, onClose, onAssign, busy }) {
  if (!event) return null;
  const assignedIds = new Set(regs.filter((r) => r.eventId === event.id && r.assigned).map((r) => r.volunteerId));
  return (
    <Modal open onClose={onClose} title="Assign volunteers to an event" size="lg" footer={<Button onClick={onClose}>Done</Button>}>
      <Select label="Event" value={event.id} onChange={(e) => onChangeEvent(events.find((x) => x.id === e.target.value))}>
        {events.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}
      </Select>
      <ul className="mt-5 divide-y divide-cream-300/60">
        {volunteers.map((v) => (
          <li key={v.id} className="flex items-center gap-3 py-3">
            <Avatar name={v.name} size={36} />
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-forest">{v.name}</p><p className="truncate text-xs text-ink/50">{(v.skills || []).join(', ') || 'No skills listed'}</p></div>
            {assignedIds.has(v.id) ? <Badge tone="sage">Assigned</Badge> : <Button size="sm" variant="outline" loading={busy} onClick={() => onAssign(v.id, v.name)}>Assign</Button>}
          </li>
        ))}
      </ul>
    </Modal>
  );
}
