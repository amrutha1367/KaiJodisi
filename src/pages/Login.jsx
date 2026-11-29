import { useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ShieldCheck, Users } from 'lucide-react';
import AuthLayout from '../components/layout/AuthLayout';
import Button from '../components/ui/Button';
import { Input, PasswordInput } from '../components/ui/Fields';
import { Alert } from '../components/ui/Feedback';
import { useAuth } from '../context/AuthContext';
import { homeFor } from '../routes/guards';
import { isEmail, safeRedirect } from '../utils/validation';

export default function Login() {
  const { login, isDemo } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  // This toggle only chooses WHICH login endpoint to call. It grants nothing: the server decides the role.
  const [admin, setAdmin] = useState(params.get('as') === 'admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setFormError('');
    const em = email.trim().toLowerCase();
    const err = {};
    if (!isEmail(em)) err.email = 'Enter a valid email address.';
    if (!isDemo && !password) err.password = 'Enter your password.';
    setErrors(err);
    if (Object.keys(err).length) return;

    setLoading(true);
    try {
      const user = await login({ email: em, password }, { admin });
      setPassword(''); // do not keep the password in memory longer than needed
      const dest = safeRedirect(location.state?.from, homeFor(user));
      // never send a volunteer into /admin (or vice-versa) because of a stale redirect
      navigate(dest.startsWith(homeFor(user)) ? dest : homeFor(user), { replace: true });
    } catch (ex) {
      setPassword('');
      // Deliberately generic: do not reveal whether the email exists.
      setFormError(ex.status === 429 ? ex.message : 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  const demoFill = (type) => { setAdmin(type === 'admin'); setEmail(type === 'admin' ? 'admin@demo.kaijodi.test' : 'meera@demo.kaijodi.test'); setPassword(''); setErrors({}); };

  return (
    <AuthLayout
      title={admin ? 'Coordinator sign-in' : 'Welcome back'}
      subtitle={admin ? 'Manage events, volunteers and attendance for your NGO.' : 'Sign in to see your events, hours and certificates.'}
      footer={!admin && <>New here? <Link to="/register" className="font-medium text-forest underline decoration-gold decoration-2 underline-offset-4">Create a volunteer account</Link></>}
    >
      <div role="tablist" aria-label="Account type" className="mb-6 grid grid-cols-2 rounded-full bg-cream-200 p-1">
        {[[false, 'Volunteer', Users], [true, 'Coordinator', ShieldCheck]].map(([val, label, Icon]) => (
          <button key={label} role="tab" type="button" aria-selected={admin === val} onClick={() => { setAdmin(val); setFormError(''); }}
            className={`flex items-center justify-center gap-2 rounded-full py-2 text-sm font-medium transition ${admin === val ? 'bg-white text-forest shadow-sm' : 'text-ink/60'}`}>
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>

      {location.state?.from && <div className="mb-4"><Alert tone="info">Please sign in to continue.</Alert></div>}
      {formError && <div className="mb-4"><Alert tone="error">{formError}</Alert></div>}

      <form onSubmit={submit} noValidate className="space-y-4">
        <Input label="Email" type="email" required autoComplete="username" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} placeholder="you@example.org" maxLength={254} />
        <PasswordInput autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} maxLength={128} />
        <Button type="submit" loading={loading} className="w-full" size="lg">{admin ? 'Sign in as coordinator' : 'Sign in'}</Button>
      </form>

      {isDemo && (
        <div className="mt-6 rounded-2xl border border-dashed border-gold bg-gold-100/60 p-4 text-xs text-[#6b4f1d]">
          <p className="font-semibold">Demo mode: no real login happens</p>
          <p className="mt-1">The password is ignored. Pick a demo persona to fill the email, then press Sign in.</p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => demoFill('volunteer')} className="rounded-full bg-white px-3 py-1.5 font-medium text-forest hover:bg-cream">Demo volunteer</button>
            <button type="button" onClick={() => demoFill('admin')} className="rounded-full bg-white px-3 py-1.5 font-medium text-forest hover:bg-cream">Demo coordinator</button>
          </div>
        </div>
      )}
    </AuthLayout>
  );
}
