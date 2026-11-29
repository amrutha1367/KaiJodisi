import { useEffect, useState } from 'react';
import { Mail, MapPin, Phone, Save } from 'lucide-react';
import { Avatar, PageHeader } from '../../components/ui/Cards';
import Button from '../../components/ui/Button';
import { AvailabilityGrid, ChipSelect, Input, Textarea } from '../../components/ui/Fields';
import { ErrorState, Skeleton } from '../../components/ui/Feedback';
import { useToast } from '../../components/ui/Toast';
import { useAsync } from '../../hooks/useAsync';
import { api } from '../../services/api';
import { INTERESTS, SKILLS } from '../../data/constants';
import { cleanMultiline, cleanText, isPhone } from '../../utils/validation';
import { fmtDate } from '../../utils/format';

export default function Profile() {
  const toast = useToast();
  const { data, loading, error, reload } = useAsync(() => api.profile.get(), []);
  const [f, setF] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => { if (data) setF({ name: data.name, phone: data.phone || '', city: data.city || '', bio: data.bio || '', skills: data.skills || [], interests: data.interests || [], availability: data.availability || {} }); }, [data]);

  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (loading || !f) return <div className="space-y-4"><Skeleton className="h-28" /><Skeleton className="h-96" /></div>;

  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const dirty = JSON.stringify(f) !== JSON.stringify({ name: data.name, phone: data.phone || '', city: data.city || '', bio: data.bio || '', skills: data.skills || [], interests: data.interests || [], availability: data.availability || {} });

  const save = async (e) => {
    e.preventDefault();
    const payload = { name: cleanText(f.name, 80), phone: cleanText(f.phone, 20), city: cleanText(f.city, 60), bio: cleanMultiline(f.bio, 300), skills: f.skills, interests: f.interests, availability: f.availability };
    const err = {};
    if (payload.name.length < 2) err.name = 'Please enter your name.';
    if (payload.phone && !isPhone(payload.phone)) err.phone = 'Enter a valid phone number.';
    setErrors(err);
    if (Object.keys(err).length) return;
    setSaving(true);
    try { await api.profile.update(payload); toast('Profile saved.'); reload(); }
    catch (ex) { toast(ex.message, 'error'); } finally { setSaving(false); }
  };

  return (
    <form onSubmit={save} noValidate>
      <PageHeader eyebrow="Your account" title="My profile" subtitle="Keep your details current so coordinators can match you to the right events."
        actions={<Button type="submit" icon={Save} loading={saving} disabled={!dirty}>Save changes</Button>} />

      <section className="card mb-6 flex flex-wrap items-center gap-5 p-6">
        <Avatar name={data.name} size={72} />
        <div>
          <h2 className="text-xl">{data.name}</h2>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink/65">
            <li className="flex items-center gap-1.5"><Mail className="h-4 w-4 text-sage" />{data.email}</li>
            {data.city && <li className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-sage" />{data.city}</li>}
            {data.phone && <li className="flex items-center gap-1.5"><Phone className="h-4 w-4 text-sage" />{data.phone}</li>}
          </ul>
          <p className="mt-2 text-xs text-ink/50">Volunteering since {fmtDate(data.joinedAt)} · {data.totalHours} verified hours</p>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card space-y-4 p-6" aria-labelledby="pi">
          <h2 id="pi" className="text-lg">Personal details</h2>
          <Input label="Full name" required value={f.name} onChange={set('name')} error={errors.name} maxLength={80} />
          <Input label="Email" value={data.email} disabled hint="Email changes require verification through support." />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Phone" type="tel" value={f.phone} onChange={set('phone')} error={errors.phone} maxLength={20} />
            <Input label="City" value={f.city} onChange={set('city')} maxLength={60} />
          </div>
          <Textarea label="About you" value={f.bio} onChange={set('bio')} max={300} count={f.bio.length} hint="A short note NGOs will see on your profile." />
        </section>

        <section className="card space-y-6 p-6" aria-labelledby="si">
          <h2 id="si" className="text-lg">Skills & interests</h2>
          <ChipSelect label="Skills" options={SKILLS} value={f.skills} onChange={(skills) => setF((s) => ({ ...s, skills }))} />
          <ChipSelect label="Causes you care about" options={INTERESTS} value={f.interests} onChange={(interests) => setF((s) => ({ ...s, interests }))} />
        </section>
      </div>

      <section className="card mt-6 p-6" aria-labelledby="av">
        <h2 id="av" className="text-lg">Weekly availability</h2>
        <p className="mb-4 mt-1 text-sm text-ink/60">Tap the times you can usually volunteer. It helps coordinators plan shifts.</p>
        <AvailabilityGrid value={f.availability} onChange={(availability) => setF((s) => ({ ...s, availability }))} />
      </section>
    </form>
  );
}
