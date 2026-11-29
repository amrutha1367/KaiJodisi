import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Circle } from 'lucide-react';
import AuthLayout from '../components/layout/AuthLayout';
import Button from '../components/ui/Button';
import { ChipSelect, Input, PasswordInput } from '../components/ui/Fields';
import { Alert } from '../components/ui/Feedback';
import { useAuth } from '../context/AuthContext';
import { INTERESTS, SKILLS } from '../data/constants';
import { cleanText, isEmail, isPhone, passwordIssues } from '../utils/validation';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [f, setF] = useState({ name: '', email: '', phone: '', city: '', password: '', confirm: '' });
  const [skills, setSkills] = useState([]);
  const [interests, setInterests] = useState([]);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const issues = passwordIssues(f.password);

  const submit = async (e) => {
    e.preventDefault();
    setFormError('');
    const name = cleanText(f.name, 80);
    const email = f.email.trim().toLowerCase();
    const err = {};
    if (name.length < 2) err.name = 'Please enter your full name.';
    if (!isEmail(email)) err.email = 'Enter a valid email address.';
    if (f.phone && !isPhone(f.phone)) err.phone = 'Enter a valid phone number.';
    if (issues.length) err.password = 'Password does not meet the requirements.';
    if (f.password !== f.confirm) err.confirm = 'Passwords do not match.';
    if (!agree) err.agree = 'Please accept the terms to continue.';
    setErrors(err);
    if (Object.keys(err).length) return;

    setLoading(true);
    try {
      // The payload has NO role field. Accounts created here are always volunteers; the server enforces it.
      await register({ name, email, phone: cleanText(f.phone, 20), city: cleanText(f.city, 60), password: f.password, skills, interests });
      setF((s) => ({ ...s, password: '', confirm: '' }));
      navigate('/volunteer', { replace: true });
    } catch (ex) {
      setFormError(ex.message || 'We could not create your account. Please try again.');
      setF((s) => ({ ...s, password: '', confirm: '' }));
    } finally { setLoading(false); }
  };

  return (
    <AuthLayout title="Join KaiJodi" subtitle="Create your volunteer profile in under two minutes."
      footer={<>Already have an account? <Link to="/login" className="font-medium text-forest underline decoration-gold decoration-2 underline-offset-4">Sign in</Link></>}>
      {formError && <div className="mb-4"><Alert tone="error">{formError}</Alert></div>}
      <form onSubmit={submit} noValidate className="space-y-4">
        <Input label="Full name" required autoComplete="name" value={f.name} onChange={set('name')} error={errors.name} maxLength={80} />
        <Input label="Email" type="email" required autoComplete="email" value={f.email} onChange={set('email')} error={errors.email} maxLength={254} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Phone (optional)" type="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} error={errors.phone} maxLength={20} />
          <Input label="City" autoComplete="address-level2" value={f.city} onChange={set('city')} maxLength={60} />
        </div>
        <div>
          <PasswordInput label="Create password" autoComplete="new-password" value={f.password} onChange={set('password')} error={errors.password} maxLength={128} />
          <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-xs" aria-label="Password requirements">
            {['At least 10 characters', 'One lowercase letter', 'One uppercase letter', 'One number'].map((r) => {
              const ok = f.password && !issues.includes(r);
              return <li key={r} className={`flex items-center gap-1.5 ${ok ? 'text-sage' : 'text-ink/45'}`}>{ok ? <Check className="h-3.5 w-3.5" /> : <Circle className="h-3 w-3" />}{r}</li>;
            })}
          </ul>
        </div>
        <PasswordInput label="Confirm password" autoComplete="new-password" value={f.confirm} onChange={set('confirm')} error={errors.confirm} maxLength={128} />
        <ChipSelect label="Skills you can offer (optional)" options={SKILLS.slice(0, 9)} value={skills} onChange={setSkills} />
        <ChipSelect label="Causes you care about (optional)" options={INTERESTS.slice(0, 6)} value={interests} onChange={setInterests} />
        <div>
          <label className="flex items-start gap-3 text-sm text-ink/75">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-4 w-4 rounded border-cream-300 accent-forest" />
            <span>I agree to the Terms and the Privacy Policy, and to share my details with NGOs for events I join.</span>
          </label>
          {errors.agree && <p role="alert" className="mt-1 text-xs font-medium text-[#9B3B32]">{errors.agree}</p>}
        </div>
        <Button type="submit" loading={loading} className="w-full" size="lg">Create my account</Button>
      </form>
    </AuthLayout>
  );
}
