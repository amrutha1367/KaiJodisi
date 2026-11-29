import { useState } from 'react';
import { Award, Download, Eye, History as HistoryIcon, Printer } from 'lucide-react';
import { Badge, PageHeader, StatCard } from '../../components/ui/Cards';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import { EmptyState, ErrorState, Skeleton } from '../../components/ui/Feedback';
import Certificate, { certificateSvg } from '../../components/certificates/Certificate';
import { BarChart, BarChartLabels } from '../../components/ui/Charts';
import { useAsync } from '../../hooks/useAsync';
import { api } from '../../services/api';
import { DEMO_MODE } from '../../config/env';
import { downloadBlob, fmtDate, fmtTime } from '../../utils/format';

export default function History() {
  const att = useAsync(() => api.attendance.mine(), []);
  const certs = useAsync(() => api.certificates.mine(), []);
  const [preview, setPreview] = useState(null);

  const total = (att.data || []).reduce((s, a) => s + a.hours, 0);
  const monthly = Object.values((att.data || []).reduce((m, a) => {
    const k = new Date(a.checkedInAt).toLocaleString('en-IN', { month: 'short' });
    m[k] = m[k] || { label: k, value: 0 }; m[k].value += a.hours; return m;
  }, {})).reverse();

  const download = (c) => {
    if (DEMO_MODE) downloadBlob(new Blob([certificateSvg(c)], { type: 'image/svg+xml' }), `kaijodi-certificate-${c.id}.svg`);
    else window.location.assign(api.certificates.downloadUrl(c.id)); // server-generated, signed PDF
  };

  return (
    <>
      <PageHeader eyebrow="Your journey" title="Hours & certificates" subtitle="Every hour below was verified through event check-in." />
      {att.error ? <ErrorState error={att.error} onRetry={att.reload} /> : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard icon={HistoryIcon} label="Verified hours" value={total} tone="forest" />
            <StatCard icon={Award} label="Certificates earned" value={certs.data?.length ?? '–'} tone="gold" delay={60} />
            <StatCard icon={Award} label="Events completed" value={att.data?.length ?? '–'} delay={120} />
          </div>

          {monthly.length > 1 && (
            <section className="card mt-6 p-6"><h2 className="mb-4 text-lg">Hours by month</h2><BarChart data={monthly} height={160} /><BarChartLabels data={monthly} /></section>
          )}

          <section className="card mt-6 overflow-hidden" aria-labelledby="ph">
            <h2 id="ph" className="p-6 pb-3 text-lg">Participation history</h2>
            {att.loading ? <div className="p-6"><Skeleton className="h-40" /></div> : att.data.length === 0 ? (
              <div className="p-6"><EmptyState title="No attendance yet" text="Check in at an event and it will appear here." /></div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="bg-cream text-xs uppercase tracking-wide text-sage"><tr><th className="px-6 py-3">Event</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Check-in</th><th className="px-6 py-3 text-right">Hours</th></tr></thead>
                  <tbody className="divide-y divide-cream-300/60">
                    {att.data.map((a) => (
                      <tr key={a.id} className="hover:bg-cream/60">
                        <td className="px-6 py-3.5"><p className="font-medium text-forest">{a.event.title}</p><p className="text-xs text-ink/50">{a.event.ngo}</p></td>
                        <td className="px-4 py-3.5 text-ink/70">{fmtDate(a.event.startsAt)}</td>
                        <td className="px-4 py-3.5 text-ink/70">{fmtTime(a.checkedInAt)}</td>
                        <td className="px-6 py-3.5 text-right"><Badge tone="sage">{a.hours} hrs</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="mt-6" aria-labelledby="ct">
            <h2 id="ct" className="mb-4 text-lg">Certificates</h2>
            {certs.loading ? <Skeleton className="h-32" /> : certs.data.length === 0 ? <EmptyState icon={Award} title="No certificates yet" text="Certificates appear after you complete an event." /> : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {certs.data.map((c) => (
                  <article key={c.id} className="card flex flex-col p-5">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gold-100 text-gold-600"><Award className="h-5 w-5" /></span>
                    <h3 className="mt-3 text-base">{c.eventTitle}</h3>
                    <p className="text-xs text-ink/55">{c.ngo} · {fmtDate(c.date)} · {c.hours} hrs</p>
                    <div className="mt-4 flex gap-2">
                      <Button size="sm" variant="outline" icon={Eye} onClick={() => setPreview(c)}>Preview</Button>
                      <Button size="sm" icon={Download} onClick={() => download(c)}>Download</Button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </>
      )}
      <Modal open={!!preview} onClose={() => setPreview(null)} title="Certificate preview" size="lg"
        footer={preview && <><Button variant="ghost" icon={Printer} onClick={() => window.print()}>Print</Button><Button icon={Download} onClick={() => download(preview)}>Download</Button></>}>
        {preview && <Certificate cert={preview} />}
        {DEMO_MODE && <p className="mt-3 text-center text-xs text-ink/50">Demo certificate generated in your browser. Real certificates come from the server as signed PDFs.</p>}
      </Modal>
    </>
  );
}
