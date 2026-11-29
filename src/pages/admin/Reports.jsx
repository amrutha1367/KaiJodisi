import { Download } from 'lucide-react';
import { PageHeader } from '../../components/ui/Cards';
import Button from '../../components/ui/Button';
import { BarChart, BarChartLabels, Donut } from '../../components/ui/Charts';
import { ErrorState, Skeleton } from '../../components/ui/Feedback';
import { useToast } from '../../components/ui/Toast';
import { useAsync } from '../../hooks/useAsync';
import { api } from '../../services/api';
import { downloadBlob, fmtDate, pct } from '../../utils/format';

// Spreadsheet apps can run text cells starting with = + - @ as formulas, so we neutralise them (CSV injection).
const csvCell = (v) => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; return `"${s.replace(/"/g, '""')}"`; };

export default function Reports() {
  const toast = useToast();
  const { data, loading, error, reload } = useAsync(() => api.stats.reports(), []);

  const exportCsv = () => {
    const head = ['Event', 'NGO', 'Date', 'Registered', 'Attended', 'Attendance %', 'Hours'];
    const rows = data.rows.map((r) => [r.title, r.ngo, fmtDate(r.date), r.registered, r.attended, pct(r.attended, r.registered), r.hours]);
    const csv = [head, ...rows].map((r) => r.map(csvCell).join(',')).join('\n');
    downloadBlob(new Blob([csv], { type: 'text/csv;charset=utf-8' }), 'kaijodi-event-report.csv');
    toast('Report downloaded.');
  };

  if (error) return <ErrorState error={error} onRetry={reload} />;

  return (
    <>
      <PageHeader eyebrow="Insights" title="Reports & analytics" subtitle="Understand participation, attendance and volunteer hours across completed events."
        actions={<Button icon={Download} onClick={exportCsv} disabled={!data}>Export CSV</Button>} />
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-6" aria-labelledby="h1"><h2 id="h1" className="mb-5 text-lg">Volunteer hours by month</h2>{loading ? <Skeleton className="h-56" /> : <><BarChart data={data.monthlyHours} /><BarChartLabels data={data.monthlyHours} /></>}</section>
        <section className="card p-6" aria-labelledby="h2"><h2 id="h2" className="mb-5 text-lg">Registrations by cause</h2>{loading ? <Skeleton className="h-56" /> : <Donut data={data.byCategory} centerValue={data.byCategory.reduce((s, d) => s + d.value, 0)} centerLabel="registrations" />}</section>
      </div>
      <section className="card mt-6 overflow-hidden" aria-labelledby="h3">
        <h2 id="h3" className="p-6 pb-3 text-lg">Completed events</h2>
        {loading ? <div className="p-6"><Skeleton className="h-40" /></div> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-cream text-xs uppercase tracking-wide text-sage"><tr><th className="px-6 py-3">Event</th><th className="px-4 py-3">Date</th><th className="px-4 py-3 text-right">Registered</th><th className="px-4 py-3 text-right">Attended</th><th className="px-4 py-3 text-right">Rate</th><th className="px-6 py-3 text-right">Hours</th></tr></thead>
              <tbody className="divide-y divide-cream-300/60">
                {data.rows.map((r) => (
                  <tr key={r.id} className="hover:bg-cream/60">
                    <td className="px-6 py-3.5"><p className="font-medium text-forest">{r.title}</p><p className="text-xs text-ink/50">{r.ngo}</p></td>
                    <td className="px-4 py-3.5 text-ink/65">{fmtDate(r.date)}</td>
                    <td className="px-4 py-3.5 text-right">{r.registered}</td><td className="px-4 py-3.5 text-right">{r.attended}</td>
                    <td className="px-4 py-3.5 text-right font-medium text-forest">{pct(r.attended, r.registered)}%</td><td className="px-6 py-3.5 text-right">{r.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
