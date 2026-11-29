import { useState } from 'react';
import { CheckCircle2, KeyRound, ShieldAlert } from 'lucide-react';
import { PageHeader } from '../../components/ui/Cards';
import Button from '../../components/ui/Button';
import { Input } from '../../components/ui/Fields';
import { Alert } from '../../components/ui/Feedback';
import QRScanner from '../../components/attendance/QRScanner';
import { useToast } from '../../components/ui/Toast';
import { api } from '../../services/api';
import { DEMO_MODE } from '../../config/env';

export default function VolunteerAttendance() {
  const toast = useToast();
  const [manual, setManual] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  // The browser sends ONLY the scanned code. It never sends hours, event ids or a "present" flag:
  // the server works those out and decides whether the check-in is valid.
  const submit = async (code) => {
    const clean = String(code).trim().slice(0, 200);
    if (!clean) { setError('Enter or scan a code first.'); return; }
    setBusy(true); setError(''); setResult(null);
    try { const r = await api.attendance.checkIn(clean); setResult(r); setManual(''); toast('Attendance recorded.'); }
    catch (ex) { setError(ex.message); } finally { setBusy(false); }
  };

  return (
    <>
      <PageHeader eyebrow="On the day" title="Check in to your event" subtitle="Scan the QR code shown by your coordinator. Your hours are credited once the NGO’s system verifies the check-in." />
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-6" aria-labelledby="sc">
          <h2 id="sc" className="mb-5 text-lg">Scan QR code</h2>
          <QRScanner onCode={submit} disabled={busy} />
        </section>
        <section className="card p-6" aria-labelledby="mn">
          <h2 id="mn" className="mb-1 flex items-center gap-2 text-lg"><KeyRound className="h-5 w-5 text-sage" /> Enter code manually</h2>
          <p className="mb-5 text-sm text-ink/60">Camera not working? Type the code printed under the QR.</p>
          <form onSubmit={(e) => { e.preventDefault(); submit(manual); }} className="space-y-4">
            <Input label="Event code" value={manual} onChange={(e) => setManual(e.target.value)} placeholder="KJ-E-1-XXXXXXXX" autoComplete="off" autoCapitalize="characters" maxLength={80} />
            <Button type="submit" loading={busy} className="w-full">Check in</Button>
          </form>
          <div className="mt-5 space-y-3" aria-live="polite">
            {error && <Alert tone="error">{error}</Alert>}
            {result && (
              <div className="animate-pop rounded-2xl border border-sage/30 bg-sage-100 p-5 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-sage" />
                <p className="mt-2 font-semibold text-forest">You’re checked in!</p>
                <p className="mt-1 text-sm text-ink/70">{result.eventTitle}</p>
                <p className="mt-2 text-sm font-medium text-forest">+{result.hours} verified hours</p>
              </div>
            )}
          </div>
          {DEMO_MODE && (
            <div className="mt-6 flex gap-3 rounded-2xl border border-dashed border-gold bg-gold-100/60 p-4 text-xs text-[#6b4f1d]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <p><strong>Demo only:</strong> sign in as the coordinator in another tab, open Attendance → generate a QR for an event you joined, and paste its code here. In production the server signs, expires and validates every code.</p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
