import { Link } from 'react-router-dom';
import { Quote } from 'lucide-react';
import Logo, { LogoMark } from '../brand/Logo';
import { DemoBanner } from '../ui/Feedback';

// Split layout shared by Login and Register.
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="flex min-h-screen flex-col">
      <DemoBanner />
      <div className="grid flex-1 lg:grid-cols-[1.05fr_1fr]">
        <aside className="relative hidden overflow-hidden bg-forest p-12 text-cream lg:flex lg:flex-col lg:justify-between">
          <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sage/30 blur-3xl" />
          <div aria-hidden className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
          <Link to="/" className="relative"><Logo light /></Link>
          <div className="relative max-w-md">
            <Quote className="mb-5 h-8 w-8 text-gold" aria-hidden />
            <p className="text-2xl font-medium leading-snug">“I came for one Sunday clean-up. Now I teach every weekend. KaiJodi made it easy to just show up.”</p>
            <p className="mt-5 text-sm text-cream/60">Meera, volunteer · sample testimonial</p>
          </div>
          <div className="relative flex items-center gap-3 text-sm text-cream/60"><LogoMark size={28} /> Joining Hands, Creating Impact</div>
        </aside>
        <section className="flex items-center justify-center bg-cream px-4 py-12 sm:px-8">
          <div className="w-full max-w-md animate-rise">
            <Link to="/" className="mb-8 inline-block lg:hidden"><Logo /></Link>
            <h1 className="text-3xl">{title}</h1>
            <p className="mt-2 text-sm text-ink/60">{subtitle}</p>
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-6 text-center text-sm text-ink/65">{footer}</div>}
          </div>
        </section>
      </div>
    </div>
  );
}
