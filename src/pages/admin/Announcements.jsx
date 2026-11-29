import { useState } from 'react';
import { Megaphone, Pin, Send, Trash2 } from 'lucide-react';
import { Badge, PageHeader } from '../../components/ui/Cards';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Fields';
import { ConfirmDialog } from '../../components/ui/Modal';
import { EmptyState, ErrorState, Skeleton } from '../../components/ui/Feedback';
import { useToast } from '../../components/ui/Toast';
import { useAsync } from '../../hooks/useAsync';
import { api } from '../../services/api';
import { cleanMultiline, cleanText } from '../../utils/validation';
import { fmtDate } from '../../utils/format';

export default function Announcements() {
  const toast = useToast();
  const { data, loading, error, reload } = useAsync(() => api.announcements.list(), []);
  const [f, setF] = useState({ title: '', body: '', audience: 'all', pinned: false });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [del, setDel] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const p = { title: cleanText(f.title, 90), body: cleanMultiline(f.body, 500), audience: f.audience, pinned: f.pinned };
    const err = {};
    if (p.title.length < 3) err.title = 'Add a short headline.';
    if (p.body.length < 10) err.body = 'Write at least a sentence.';
    setErrors(err); if (Object.keys(err).length) return;
    setSaving(true);
    try { await api.announcements.create(p); toast('Announcement published.'); setF({ title: '', body: '', audience: 'all', pinned: false }); reload(); }
    catch (ex) { toast(ex.message, 'error'); } finally { setSaving(false); }
  };

  const remove = async () => {
    try { await api.announcements.remove(del.id); toast('Announcement deleted.', 'info'); setDel(null); reload(); } catch (ex) { toast(ex.message, 'error'); }
  };

  return (
    <>
      <PageHeader eyebrow="Communication" title="Announcements" subtitle="Share updates with your volunteers. They appear on every volunteer dashboard." />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <form onSubmit={submit} noValidate className="card h-fit space-y-4 p-6" aria-labelledby="nw">
          <h2 id="nw" className="flex items-center gap-2 text-lg"><Megaphone className="h-5 w-5 text-gold-600" /> New announcement</h2>
          <Input label="Headline" required value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} error={errors.title} maxLength={90} />
          <Textarea label="Message" value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} error={errors.body} max={500} count={f.body.length} />
          <Select label="Audience" value={f.audience} onChange={(e) => setF({ ...f, audience: e.target.value })}><option value="all">Everyone</option><option value="volunteers">Volunteers only</option></Select>
          <label className="flex items-center gap-3 text-sm text-ink/75"><input type="checkbox" checked={f.pinned} onChange={(e) => setF({ ...f, pinned: e.target.checked })} className="h-4 w-4 accent-forest" /> Pin to the top</label>
          <Button type="submit" icon={Send} loading={saving} className="w-full">Publish</Button>
        </form>

        <section aria-label="Published announcements">
          {error ? <ErrorState error={error} onRetry={reload} /> : loading ? <Skeleton className="h-64" /> : data.length === 0 ? <EmptyState icon={Megaphone} title="Nothing published yet" /> : (
            <ul className="space-y-4">
              {data.map((n) => (
                <li key={n.id} className="card p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div><p className="flex items-center gap-2 font-semibold text-forest">{n.pinned && <Pin className="h-4 w-4 text-gold-600" aria-label="Pinned" />}{n.title}</p><p className="mt-0.5 text-xs text-ink/50">{n.author} · {fmtDate(n.createdAt)}</p></div>
                    <Button variant="ghost" size="sm" icon={Trash2} onClick={() => setDel(n)} aria-label={`Delete ${n.title}`} />
                  </div>
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink/75">{n.body}</p>
                  <Badge tone="cream" className="mt-3">{n.audience === 'all' ? 'Everyone' : 'Volunteers'}</Badge>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <ConfirmDialog open={!!del} onClose={() => setDel(null)} onConfirm={remove} danger confirmLabel="Delete" title="Delete announcement?" message={`“${del?.title}” will be removed for everyone.`} />
    </>
  );
}
