import { Link } from 'react-router-dom';
import { Award, CalendarCheck2, Clock, Megaphone, Pin, QrCode, Target } from 'lucide-react';
import { Badge, PageHeader, ProgressBar, StatCard } from '../../components/ui/Cards';
import Button from '../../components/ui/Button';
import { EmptyState, ErrorState, Skeleton } from '../../components/ui/Feedback';
import { HBars } from '../../components/ui/Charts';
import { useAuth } from '../../context/AuthContext';
import { useAsync } from '../../hooks/useAsync';
import { api } from '../../services/api';
import { fmtDate, fmtTime } from '../../utils/format';

export default function VolunteerDashboard() {
  const { user } = useAuth();
  const stats = useAsync(() => api.stats.mine(), []);
  const events = useAsync(() => api.events.list({ status: 'upcoming' }), []);
  const regs = useAsync(() => api.registrations.mine(), []);
  const news = useAsync(() => api.announcements.list(), []);

  const mine = (events.data || []).filter((e) => (regs.data || []).some((r) => r.eventId === e.id && r.status === 'registered'));
  const first = user?.name?.split(' ')[0];
  const s = stats.data;

  return (
    <>
      <PageHeader eyebrow="Volunteer dashboard" title={`Namaste, ${first} 👋`} subtitle="Here’s a snapshot of your impact and what’s coming up."
        actions={<><Button to="/volunteer/attendance" icon={QrCode} variant="outline">Check in</Button><Button to="/volunteer/events">Find events</Button></>} />

      {stats.error ? <ErrorState error={stats.error} onRetry={stats.reload} /> : (
        <section aria-label="Your statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {!s ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-32" />) : (
            <>
              <StatCard icon={Clock} label="Verified hours" value={s.totalHours} sub="Counted by the NGO after check-in" tone="forest" />
              <StatCard icon={CalendarCheck2} label="Events attended" value={s.eventsAttended} sub="Across all causes" delay={60} />
              <StatCard icon={Target} label="Upcoming events" value={s.upcoming} sub="You’re registered" tone="gold" delay={120} />
              <StatCard icon={Award} label="Certificates" value={s.certificates} sub="Ready to download" delay={180} />
            </>
          )}
        </section>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="card p-6" aria-labelledby="up">
          <div className="mb-4 flex items-center justify-between"><h2 id="up" className="text-lg">My upcoming events</h2><Link to="/volunteer/events" className="text-sm text-sage hover:underline">Browse more</Link></div>
          {events.loading || regs.loading ? <Skeleton className="h-40" /> : mine.length === 0 ? (
            <EmptyState title="Nothing planned yet" text="Pick an event that fits your week. It only takes a tap." action={<Button to="/volunteer/events" size="sm">Browse events</Button>} />
          ) : (
            <ul className="divide-y divide-cream-300/70">
              {mine.map((e) => (
                <li key={e.id} className="flex items-center gap-4 py-3.5">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-forest text-center leading-none text-cream"><div><div className="text-lg font-semibold">{new Date(e.startsAt).getDate()}</div><div className="mt-0.5 text-[10px] uppercase text-gold">{new Date(e.startsAt).toLocaleString('en-IN', { month: 'short' })}</div></div></div>
                  <div className="min-w-0 flex-1"><p className="truncate font-medium text-forest">{e.title}</p><p className="truncate text-xs text-ink/55">{fmtDate(e.startsAt, { weekday: 'short' })} · {fmtTime(e.startsAt)} · {e.location}</p></div>
                  <Badge tone="sage">{e.hours} hrs</Badge>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-6" aria-labelledby="goal">
          <h2 id="goal" className="text-lg">Your 40-hour goal</h2>
          {!s ? <Skeleton className="mt-4 h-24" /> : (
            <>
              <p className="mt-4 text-4xl font-semibold text-forest">{s.totalHours}<span className="text-lg font-normal text-ink/50"> / {s.goalHours} hrs</span></p>
              <div className="mt-3"><ProgressBar value={s.totalHours} max={s.goalHours} label="Progress to goal" /></div>
              <p className="mt-3 text-sm text-ink/60">{Math.max(s.goalHours - s.totalHours, 0)} hours to your next milestone.</p>
              {s.byCategory.length > 0 && <div className="mt-6"><h3 className="mb-3 text-sm font-medium text-forest">Hours by cause</h3><HBars data={s.byCategory} /></div>}
            </>
          )}
        </section>
      </div>

      <section className="card mt-6 p-6" aria-labelledby="ann">
        <h2 id="ann" className="mb-4 flex items-center gap-2 text-lg"><Megaphone className="h-5 w-5 text-gold-600" /> Announcements</h2>
        {news.loading ? <Skeleton className="h-24" /> : (
          <ul className="grid gap-4 md:grid-cols-3">
            {(news.data || []).slice(0, 3).map((n) => (
              <li key={n.id} className="rounded-2xl bg-cream p-4">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-forest">{n.pinned && <Pin className="h-3.5 w-3.5 text-gold-600" />}{n.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{n.body}</p>
                <p className="mt-3 text-xs text-ink/45">{fmtDate(n.createdAt)}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
