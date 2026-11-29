import { Link } from 'react-router-dom';
import { LockKeyhole, Compass } from 'lucide-react';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { homeFor } from '../routes/guards';

function Shell({ icon: Icon, code, title, text }) {
  const { user } = useAuth();
  return (
    <div className="paper grid min-h-[70vh] place-items-center px-4 py-16 text-center">
      <div className="animate-rise">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sage-100 text-sage"><Icon className="h-7 w-7" /></span>
        <p className="mt-5 text-sm font-medium tracking-widest text-gold-600">{code}</p>
        <h1 className="mt-1 text-3xl">{title}</h1>
        <p className="mx-auto mt-3 max-w-md text-ink/65">{text}</p>
        <div className="mt-7 flex justify-center gap-3">
          <Button to={user ? homeFor(user) : '/'}>{user ? 'Back to my dashboard' : 'Back to home'}</Button>
          {!user && <Button to="/login" variant="outline">Sign in</Button>}
        </div>
      </div>
    </div>
  );
}

export const NotFound = () => <Shell icon={Compass} code="404" title="We couldn’t find that page" text="The link may be old or mistyped. Let’s get you back on track." />;
export const Forbidden = () => <Shell icon={LockKeyhole} code="403" title="This area isn’t for your account" text="You don’t have permission to view that page. If you think this is a mistake, contact your coordinator." />;
