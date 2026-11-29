import { useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { Input, Select, Textarea, ChipSelect } from '../ui/Fields';
import { CATEGORIES, SKILLS } from '../../data/constants';
import { cleanMultiline, cleanText } from '../../utils/validation';

const toLocal = (iso) => { const d = new Date(iso); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); };

// Admin create/edit form. Values are cleaned client-side; the API must validate again.
export default function EventForm({ event, onClose, onSave }) {
  const [f, setF] = useState(() => event ? { ...event, startsAt: toLocal(event.startsAt), endsAt: toLocal(event.endsAt) } : {
    title: '', ngo: '', category: CATEGORIES[0], description: '', location: '', startsAt: '', endsAt: '', hours: 3, capacity: 30, skills: [],
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const clean = {
      ...f, title: cleanText(f.title, 100), ngo: cleanText(f.ngo, 80), location: cleanText(f.location, 120),
      description: cleanMultiline(f.description, 1000), hours: Number(f.hours), capacity: Number(f.capacity),
    };
    const err = {};
    if (clean.title.length < 4) err.title = 'Give the event a clear title (4+ characters).';
    if (!clean.ngo) err.ngo = 'Which NGO is organising this?';
    if (!clean.location) err.location = 'Add a location.';
    if (!f.startsAt) err.startsAt = 'Choose a start time.';
    if (!f.endsAt) err.endsAt = 'Choose an end time.';
    if (f.startsAt && f.endsAt && new Date(f.endsAt) <= new Date(f.startsAt)) err.endsAt = 'End must be after the start.';
    if (!(clean.hours > 0 && clean.hours <= 24)) err.hours = 'Between 1 and 24 hours.';
    if (!(Number.isInteger(clean.capacity) && clean.capacity >= 1 && clean.capacity <= 1000)) err.capacity = 'Between 1 and 1000.';
    setErrors(err);
    if (Object.keys(err).length) return;
    setSaving(true);
    try { await onSave({ ...clean, startsAt: new Date(f.startsAt).toISOString(), endsAt: new Date(f.endsAt).toISOString() }); }
    finally { setSaving(false); }
  };

  return (
    <Modal open onClose={onClose} title={event ? 'Edit event' : 'Create new event'} size="lg"
      footer={<><Button variant="ghost" onClick={onClose} disabled={saving}>Cancel</Button><Button type="submit" form="event-form" loading={saving}>{event ? 'Save changes' : 'Create event'}</Button></>}>
      <form id="event-form" onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2"><Input label="Event title" required value={f.title} onChange={set('title')} error={errors.title} maxLength={100} /></div>
        <Input label="Organising NGO" required value={f.ngo} onChange={set('ngo')} error={errors.ngo} maxLength={80} />
        <Select label="Category" value={f.category} onChange={set('category')}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</Select>
        <div className="sm:col-span-2"><Input label="Location" required value={f.location} onChange={set('location')} error={errors.location} maxLength={120} /></div>
        <Input label="Starts" type="datetime-local" required value={f.startsAt} onChange={set('startsAt')} error={errors.startsAt} />
        <Input label="Ends" type="datetime-local" required value={f.endsAt} onChange={set('endsAt')} error={errors.endsAt} />
        <Input label="Volunteer hours" type="number" min="1" max="24" step="0.5" value={f.hours} onChange={set('hours')} error={errors.hours} hint="Hours awarded after verified check-in." />
        <Input label="Capacity" type="number" min="1" max="1000" value={f.capacity} onChange={set('capacity')} error={errors.capacity} />
        <div className="sm:col-span-2"><Textarea label="Description" value={f.description} onChange={set('description')} max={1000} count={f.description.length} /></div>
        <div className="sm:col-span-2"><ChipSelect label="Helpful skills (optional)" options={SKILLS} value={f.skills} onChange={(skills) => setF((s) => ({ ...s, skills }))} /></div>
      </form>
    </Modal>
  );
}
