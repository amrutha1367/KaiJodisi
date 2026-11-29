import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from '../brand/Logo';
import Button from '../ui/Button';
import { DemoBanner } from '../ui/Feedback';
import { useAuth } from '../../context/AuthContext';
import { homeFor } from '../../routes/guards';

const links = [['/', 'Home'], ['/events', 'Events'], ['/#how', 'How it works'], ['/#impact', 'Impact']];

export default function PublicLayout() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen flex-col">
      <DemoBanner />
      <header className="sticky top-0 z-40 border-b border-cream-300/60 bg-cream/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link to="/" aria-label="KaiJodi home"><Logo /></Link>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {links.map(([to, label]) => (
              to.includes('#')
                ? <a key={to} href={to} className="rounded-full px-4 py-2 text-sm text-ink/75 hover:bg-forest/5 hover:text-forest">{label}</a>
                : <NavLink key={to} to={to} end className={({ isActive }) => `rounded-full px-4 py-2 text-sm transition ${isActive ? 'bg-forest/8 font-medium text-forest' : 'text-ink/75 hover:bg-forest/5 hover:text-forest'}`}>{label}</NavLink>
            ))}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            {user ? <Button to={homeFor(user)} size="sm">Go to dashboard</Button> : (
              <>
                <Button to="/login" variant="ghost" size="sm">Sign in</Button>
                <Button to="/register" size="sm">Join as volunteer</Button>
              </>
            )}
          </div>
          <button className="rounded-full p-2 text-forest md:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="animate-rise border-t border-cream-300 bg-cream px-4 pb-5 pt-3 md:hidden">
            <nav className="flex flex-col" aria-label="Mobile">
              {links.map(([to, label]) => <Link key={to} to={to} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-ink hover:bg-forest/5">{label}</Link>)}
            </nav>
            <div className="mt-3 flex gap-2">
              {user ? <Button to={homeFor(user)} className="flex-1">Dashboard</Button> : (
                <>
                  <Button to="/login" variant="outline" className="flex-1">Sign in</Button>
                  <Button to="/register" className="flex-1">Join</Button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main id="main" className="flex-1"><Outlet /></main>

      <footer className="bg-forest text-cream/80">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo light showTagline />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/65">
              KaiJodi helps NGOs welcome, organise and recognise the people who give their time, so every hour of effort lands where it matters.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-gold">Explore</h4>
            <ul className="space-y-2 text-sm"><li><Link to="/events" className="hover:text-white">Browse events</Link></li><li><Link to="/register" className="hover:text-white">Become a volunteer</Link></li><li><Link to="/login" className="hover:text-white">Sign in</Link></li></ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-gold">For NGOs</h4>
            <ul className="space-y-2 text-sm"><li><Link to="/login?as=admin" className="hover:text-white">Coordinator sign-in</Link></li><li><a href="#how" className="hover:text-white">How it works</a></li></ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-cream/50">© 2026 KaiJodi · Joining Hands, Creating Impact</div>
      </footer>
    </div>
  );
}
