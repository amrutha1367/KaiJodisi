import { Link } from 'react-router-dom';
import { CalendarDays, Clock, UserPlus, Users } from 'lucide-react';
import { PageHeader, StatCard } from '../../components/ui/Cards';
import Button from '../../components/ui/Button';
import { BarChart, BarChartLabels, HBars } from '../../components/ui/Charts';
import { ErrorState, Skeleton } from '../../components/ui/Feedback';
import { useAuth } from '../../context/AuthContext';
import { useAsync } from '../../hooks/useAsync';
import { api } from '../../services/api';

export default function AdminDashboard() {
  const { user } = useAuth();
  const { data: s, error, reload } = useAsync(() => api.stats.admin(), []);

  return (
    <>
      <PageHeader eyebrow="Coordinator overview" title={`Welcome, ${user?.name?.split(' ')[0]}`} subtitle="A live look at your volunteers, events and hours."
        actions={<><Button to="/admin/attendance" variant="outline">Attendance</Button><Button to="/admin/events">Manage events</Button></>} />
      {error ? <ErrorState error={error} onRetry={reload} /> : (
        <>
          <section aria-label="Key statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {!s ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-32" />) : (
              <>
                <StatCard icon={Users} label="Registered volunteers" value={s.volunteers} sub={`${s.newThisMonth} joined this month`} tone="forest" />
                <StatCard icon={CalendarDays} label="Active events" value={s.activeEvents} sub={`${s.registrations} registrations`} delay={60} />
                <StatCard icon={Clock} label="Verified hours (all time)" value={s.totalHours.toLocaleString('en-IN')} tone="gold" delay={120} />
                <StatCard icon={UserPlus} label="New volunteers" value={s.newThisMonth} sub="Last 30 days" delay={180} />
              </>
            )}
          </section>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <section className="card p-6" aria-labelledby="mh">
              <h2 id="mh" className="mb-1 text-lg">Volunteer hours by month</h2>
              <p className="mb-5 text-xs text-ink/50">Verified through attendance check-in</p>
              {!s ? <Skeleton className="h-52" /> : <><BarChart data={s.monthlyHours} /><BarChartLabels data={s.monthlyHours} /></>}
            </section>
            <section className="card p-6" aria-labelledby="fe">
              <div className="mb-5 flex items-center justify-between"><h2 id="fe" className="text-lg">Event fill rate</h2><Link to="/admin/events" className="text-sm text-sage hover:underline">All events</Link></div>
              {!s ? <Skeleton className="h-52" /> : <HBars data={s.topEvents} />}
            </section>
          </div>
        </>
      )}
    </>
  );
}
