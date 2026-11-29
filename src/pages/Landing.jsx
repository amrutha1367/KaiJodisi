import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CalendarCheck2, Award, QrCode, ShieldCheck, BarChart3, Megaphone, HeartHandshake, Users2, Sprout } from 'lucide-react';
import Button from '../components/ui/Button';
import EventCard from '../components/events/EventCard';
import { LogoMark } from '../components/brand/Logo';
import { CardSkeletons } from '../components/ui/Feedback';
import { useAsync } from '../hooks/useAsync';
import { api } from '../services/api';

const steps = [
  { icon: HeartHandshake, title: 'Create your profile', text: 'Tell NGOs your skills, causes you care about and the hours you can offer each week.' },
  { icon: CalendarCheck2, title: 'Pick what fits', text: 'Browse nearby events, filter by cause and join in two taps. No endless forms.' },
  { icon: QrCode, title: 'Show up and check in', text: 'Scan the event QR on arrival. Your attendance is verified by the NGO’s system.' },
  { icon: Award, title: 'Get recognised', text: 'Hours add up automatically and every completed event earns a certificate.' },
];

export default function Landing() {
  const navigate = useNavigate();
  const { data: events, loading } = useAsync(() => api.events.list({ status: 'upcoming' }), []);
  const featured = (events || []).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="paper relative overflow-hidden">
        <div aria-hidden className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-sage/15 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:py-24">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/25 bg-white px-4 py-1.5 text-xs font-medium text-sage">
              <Sprout className="h-3.5 w-3.5" /> Volunteer management built for NGOs
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-[3.4rem]">
              Kind people need <span className="relative whitespace-nowrap text-sage">good coordination<svg aria-hidden className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" preserveAspectRatio="none"><path d="M2 5c40-4 90-4 196 0" stroke="#D6A85F" strokeWidth="3" fill="none" strokeLinecap="round" /></svg></span> too.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
              KaiJodi brings volunteers and NGOs onto one calm, simple platform: discover events, show up, track your hours and be thanked properly. <em className="not-italic text-forest">Joining hands, creating impact.</em>
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/register" size="lg" icon={ArrowRight}>Join as a volunteer</Button>
              <Button to="/events" variant="outline" size="lg">Browse events</Button>
            </div>
            <p className="mt-5 text-sm text-ink/55">Coordinating an NGO? <Link to="/login?as=admin" className="font-medium text-forest underline decoration-gold decoration-2 underline-offset-4">Coordinator sign-in</Link></p>
          </div>

          <div className="relative mx-auto w-full max-w-md animate-rise" style={{ animationDelay: '150ms' }}>
            <div aria-hidden className="absolute inset-4 rotate-3 rounded-[2.5rem] bg-gold/25" />
            <div className="relative rounded-[2.5rem] bg-forest p-8 text-cream shadow-lift">
              <LogoMark size={72} />
              <p className="mt-6 text-2xl font-semibold leading-snug">Every hour counts.<br />Every hand matters.</p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/10 p-4"><p className="text-2xl font-bold text-gold">4 hrs</p><p className="mt-1 text-xs text-cream/70">credited after verified check-in</p></div>
                <div className="rounded-2xl bg-white/10 p-4"><p className="text-2xl font-bold text-gold">1 tap</p><p className="mt-1 text-xs text-cream/70">to register for an event</p></div>
              </div>
              <p className="mt-5 text-[11px] text-cream/45">Illustrative figures for the demo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-sage">How it works</p>
          <h2 className="mt-2 text-3xl">From “I’d love to help” to a certificate in your hand</h2>
        </div>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="card relative p-6 transition hover:-translate-y-1 hover:shadow-lift">
              <span className="absolute right-5 top-4 text-5xl font-bold text-cream-300/80" aria-hidden>{i + 1}</span>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sage-100 text-sage"><Icon className="h-6 w-6" /></span>
              <h3 className="mt-5 text-lg">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Two experiences */}
      <section className="bg-forest py-20 text-cream">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div className="rounded-xl3 bg-white/8 p-8">
            <Users2 className="h-8 w-8 text-gold" />
            <h2 className="mt-4 text-2xl !text-cream">For volunteers</h2>
            <ul className="mt-5 space-y-3 text-sm text-cream/80">
              <li className="flex gap-3"><CalendarCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />Find and join events that match your skills and schedule</li>
              <li className="flex gap-3"><QrCode className="mt-0.5 h-4 w-4 shrink-0 text-gold" />Check in with a QR code. No paper registers</li>
              <li className="flex gap-3"><Award className="mt-0.5 h-4 w-4 shrink-0 text-gold" />See your hours grow and download certificates</li>
            </ul>
            <Button to="/register" variant="gold" className="mt-7">Start volunteering</Button>
          </div>
          <div className="rounded-xl3 bg-white/8 p-8">
            <ShieldCheck className="h-8 w-8 text-gold" />
            <h2 className="mt-4 text-2xl !text-cream">For NGO coordinators</h2>
            <ul className="mt-5 space-y-3 text-sm text-cream/80">
              <li className="flex gap-3"><BarChart3 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />Live dashboards for volunteers, hours and attendance</li>
              <li className="flex gap-3"><QrCode className="mt-0.5 h-4 w-4 shrink-0 text-gold" />Generate time-limited QR codes for every event</li>
              <li className="flex gap-3"><Megaphone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />Assign volunteers and keep everyone informed</li>
            </ul>
            <Button to="/login?as=admin" variant="light" className="mt-7">Coordinator sign-in</Button>
          </div>
        </div>
      </section>

      {/* Upcoming */}
      <section id="impact" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs font-medium uppercase tracking-[0.2em] text-sage">Happening soon</p><h2 className="mt-2 text-3xl">Upcoming events near you</h2></div>
          <Button to="/events" variant="outline" size="sm" icon={ArrowRight}>See all events</Button>
        </div>
        {loading ? <CardSkeletons /> : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((e, i) => <EventCard key={e.id} event={e} index={i} onOpen={() => navigate('/events')} />)}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-24 sm:px-6">
        <div className="relative overflow-hidden rounded-xl3 bg-gradient-to-br from-sage to-forest p-10 text-center text-cream sm:p-14">
          <div aria-hidden className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gold/20 blur-2xl" />
          <h2 className="relative text-3xl !text-cream">Ready to lend a hand?</h2>
          <p className="relative mx-auto mt-3 max-w-lg text-cream/80">It takes two minutes to join. Your first event could be this weekend.</p>
          <div className="relative mt-7"><Button to="/register" variant="gold" size="lg">Create my volunteer account</Button></div>
        </div>
      </section>
    </>
  );
}
