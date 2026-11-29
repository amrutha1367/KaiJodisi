import { useState } from 'react';
import { CheckCircle2, Clock3, QrCode, RefreshCw } from 'lucide-react';
import { Avatar, Badge, PageHeader, ProgressBar } from '../../components/ui/Cards';
import Button from '../../components/ui/Button';
import { Select } from '../../components/ui/Fields';
import { EmptyState, ErrorState, Skeleton } from '../../components/ui/Feedback';
import QRCodeCard from '../../components/attendance/QRCodeCard';
import { useToast } from '../../components/ui/Toast';
import { useAsync } from '../../hooks/useAsync';
import { api } from '../../services/api';
import { fmtTime, pct } from '../../utils/format';

export default function AdminAttendance() {
  const toast = useToast();
  const events = useAsync(() => api.events.list({}), []);
  const [eventId, setEventId] = useState('');
  const [qr, setQr] = useState(null);
  const [gen, setGen] = useState(false);

  const current = eventId || events.data?.find((e) => e.status === 'upcoming')?.id || events.data?.[0]?.id || '';
  const event = events.data?.find((e) => e.id === current);
  const att = useAsync(() => (current ? api.attendance.forEvent(current) : Promise.resolve([])), [current]);

  const generate = async () => {
    setGen(true);
    try { setQr({ ...(await api.attendance.generateQr(current)), eventId: current }); toast('New QR code generated. It expires in 15 minutes.'); }
    catch (ex) { toast(ex.message, 'error'); } finally { setGen(false); }
  };

  const present = (att.data || []).filter((a) => a.checkedInAt).length;
  const total = att.data?.length || 0;

  return (
    <>
      <PageHeader eyebrow="Event day" title="Attendance" subtitle="Generate a time-limited QR code and watch check-ins arrive. Attendance is recorded by the server only." />
      {events.error ? <ErrorState error={events.error} onRetry={events.reload} /> : events.loading ? <Skeleton className="h-96" /> : (
        <>
          <div className="mb-6 max-w-xl"><Select label="Event" value={current} onChange={(e) => { setEventId(e.target.value); setQr(null); }}>
            {events.data.map((e) => <option key={e.id} value={e.id}>{e.title}{e.status === 'completed' ? ' (completed)' : ''}</option>)}
          </Select></div>
          <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
            <section className="card p-6" aria-labelledby="qr">
              <h2 id="qr" className="mb-5 flex items-center gap-2 text-lg"><QrCode className="h-5 w-5 text-sage" /> Check-in QR code</h2>
              {qr && qr.eventId === current ? (
                <>
                  <QRCodeCard code={qr.code} expiresAt={qr.expiresAt} title={event?.title} />
                  <Button variant="outline" size="sm" icon={RefreshCw} onClick={generate} loading={gen} className="mx-auto mt-5">Generate new code</Button>
                </>
              ) : (
                <div className="text-center">
                  <p className="mb-5 text-sm text-ink/60">Codes are issued by the server, expire after 15 minutes and only work for this event.</p>
                  <Button onClick={generate} loading={gen} icon={QrCode} disabled={!current}>Generate QR code</Button>
                </div>
              )}
            </section>
            <section className="card p-6" aria-labelledby="mon">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 id="mon" className="text-lg">Live attendance</h2>
                <Button variant="ghost" size="sm" icon={RefreshCw} onClick={att.reload}>Refresh</Button>
              </div>
              {att.loading ? <Skeleton className="h-52" /> : att.error ? <ErrorState error={att.error} onRetry={att.reload} /> : total === 0 ? (
                <EmptyState title="No registered volunteers" text="Registrations for this event will be listed here." />
              ) : (
                <>
                  <div className="mb-5 rounded-2xl bg-cream p-4">
                    <div className="mb-2 flex justify-between text-sm"><span className="font-medium text-forest">{present} of {total} checked in</span><span className="text-ink/60">{pct(present, total)}%</span></div>
                    <ProgressBar value={present} max={total} label="Attendance progress" />
                  </div>
                  <ul className="divide-y divide-cream-300/60">
                    {att.data.map((a) => (
                      <li key={a.volunteer.id} className="flex items-center gap-3 py-3">
                        <Avatar name={a.volunteer.name} size={36} />
                        <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-forest">{a.volunteer.name}</p><p className="truncate text-xs text-ink/50">{a.volunteer.email}</p></div>
                        {a.checkedInAt ? <Badge tone="sage"><CheckCircle2 className="h-3 w-3" />In at {fmtTime(a.checkedInAt)} · {a.hours} hrs</Badge> : <Badge tone="cream"><Clock3 className="h-3 w-3" />Not yet</Badge>}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </section>
          </div>
        </>
      )}
    </>
  );
}
