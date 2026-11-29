import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BarChart3, CalendarDays, ClipboardCheck, History, LayoutDashboard, LogOut, Megaphone, Menu, QrCode, ShieldCheck, UserCircle, Users, X } from 'lucide-react';
import Logo from '../brand/Logo';
import { Avatar, Badge } from '../ui/Cards';
import { ConfirmDialog } from '../ui/Modal';
import { DemoBanner } from '../ui/Feedback';
import { useAuth } from '../../context/AuthContext';

const NAV = {
  volunteer: [
    ['/volunteer', 'Dashboard', LayoutDashboard, true],
    ['/volunteer/events', 'Find events', CalendarDays],
    ['/volunteer/attendance', 'Check in', QrCode],
    ['/volunteer/history', 'Hours & certificates', History],
    ['/volunteer/profile', 'My profile', UserCircle],
  ],
  admin: [
    ['/admin', 'Overview', LayoutDashboard, true],
    ['/admin/events', 'Events', CalendarDays],
    ['/admin/volunteers', 'Volunteers', Users],
    ['/admin/attendance', 'Attendance', ClipboardCheck],
    ['/admin/reports', 'Reports', BarChart3],
    ['/admin/announcements', 'Announcements', Megaphone],
  ],
};

export default function DashboardLayout({ role }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const items = NAV[role];

  const doLogout = async () => {
    setBusy(true);
    await logout().catch(() => {});
    navigate('/login', { replace: true });
  };

  const sidebar = (
    <div className="flex h-full flex-col bg-forest text-cream">
      <div className="flex h-16 items-center justify-between px-5">
        <Link to="/" aria-label="KaiJodi home"><Logo light /></Link>
        <button className="rounded-full p-1.5 text-cream/70 lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
      </div>
      <div className="px-5 pb-4 pt-2">
        <Badge tone="gold" className="uppercase tracking-wider">{role === 'admin' ? <><ShieldCheck className="h-3 w-3" /> Coordinator</> : 'Volunteer'}</Badge>
      </div>
      <nav className="flex-1 space-y-1 px-3" aria-label={`${role} navigation`}>
        {items.map(([to, label, Icon, end]) => (
          <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}
            className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${isActive ? 'bg-cream font-medium text-forest' : 'text-cream/75 hover:bg-white/8 hover:text-white'}`}>
            <Icon className="h-[18px] w-[18px]" aria-hidden /> {label}
          </NavLink>
        ))}
      </nav>
      <div className="m-3 rounded-2xl bg-white/8 p-3">
        <div className="flex items-center gap-3">
          <Avatar name={user?.name} size={38} />
          <div className="min-w-0"><p className="truncate text-sm font-medium">{user?.name}</p><p className="truncate text-xs text-cream/55">{user?.email}</p></div>
        </div>
        <button onClick={() => setConfirm(true)} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/15 py-2 text-sm text-cream/80 transition hover:bg-white/10 hover:text-white">
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[270px_1fr]">
      <aside className="sticky top-0 hidden h-screen lg:block">{sidebar}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-forest/50 backdrop-blur-sm" onClick={() => setOpen(false)} aria-hidden />
          <div className="relative h-full w-72 max-w-[85%] animate-pop">{sidebar}</div>
        </div>
      )}
      <div className="min-w-0">
        <DemoBanner />
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-cream-300/70 bg-cream/90 px-4 backdrop-blur lg:hidden">
          <button onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-full p-2 text-forest"><Menu /></button>
          <Logo size={30} />
          <Avatar name={user?.name} size={32} />
        </header>
        <main id="main" className="paper mx-auto max-w-7xl px-4 py-8 sm:px-8 lg:py-10"><Outlet /></main>
      </div>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={doLogout} loading={busy}
        title="Sign out?" message="You will need to sign in again to access your dashboard." confirmLabel="Sign out" />
    </div>
  );
}
