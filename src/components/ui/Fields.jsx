import { forwardRef, useId, useState } from 'react';
import { Eye, EyeOff, Search, X } from 'lucide-react';
import { DAYS, SLOTS } from '../../data/constants';

// All fields render user values as controlled React inputs (auto-escaped). Pair with cleanText() on submit.

export function Field({ label, error, hint, children, htmlFor, required }) {
  return (
    <div>
      {label && (
        <label htmlFor={htmlFor} className="label">
          {label} {required && <span className="text-gold-600" aria-hidden>*</span>}
        </label>
      )}
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-ink/55">{hint}</p>}
      {error && <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B3B32]">{error}</p>}
    </div>
  );
}

export const Input = forwardRef(function Input({ label, error, hint, required, className = '', ...props }, ref) {
  const id = useId();
  return (
    <Field label={label} error={error} hint={hint} htmlFor={id} required={required}>
      <input id={id} ref={ref} required={required} aria-invalid={!!error} className={`input ${error ? 'border-[#9B3B32]/60' : ''} ${className}`} {...props} />
    </Field>
  );
});

export function PasswordInput({ label = 'Password', error, hint, ...props }) {
  const id = useId();
  const [show, setShow] = useState(false);
  return (
    <Field label={label} error={error} hint={hint} htmlFor={id} required>
      <div className="relative">
        <input id={id} type={show ? 'text' : 'password'} aria-invalid={!!error} className={`input pr-12 ${error ? 'border-[#9B3B32]/60' : ''}`} {...props} />
        <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-forest/60 hover:text-forest">
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </Field>
  );
}

export function Textarea({ label, error, hint, count, max, ...props }) {
  const id = useId();
  return (
    <Field label={label} error={error} hint={hint} htmlFor={id}>
      <textarea id={id} rows={4} maxLength={max} aria-invalid={!!error} className="input resize-none" {...props} />
      {max && <p className="mt-1 text-right text-xs text-ink/45">{count}/{max}</p>}
    </Field>
  );
}

export function Select({ label, error, children, ...props }) {
  const id = useId();
  return (
    <Field label={label} error={error} htmlFor={id}>
      <select id={id} className="input appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%23173F35%22 stroke-width=%222%22><path d=%22m4 6 4 4 4-4%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10" {...props}>
        {children}
      </select>
    </Field>
  );
}

export function SearchBar({ value, onChange, placeholder = 'Search…', className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/50" aria-hidden />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} maxLength={80} className="input rounded-full pl-11 pr-10" />
      {value && (
        <button type="button" onClick={() => onChange('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-forest/50 hover:text-forest">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

// Multi-select pills (skills / interests)
export function ChipSelect({ label, options, value, onChange, max }) {
  const toggle = (o) => {
    if (value.includes(o)) onChange(value.filter((v) => v !== o));
    else if (!max || value.length < max) onChange([...value, o]);
  };
  return (
    <div>
      <span className="label">{label}</span>
      <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map((o) => {
          const on = value.includes(o);
          return (
            <button key={o} type="button" onClick={() => toggle(o)} aria-pressed={on}
              className={`rounded-full border px-3.5 py-1.5 text-sm transition ${on ? 'border-forest bg-forest text-cream' : 'border-cream-300 bg-white text-ink hover:border-sage'}`}>
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Weekly availability: day x time-slot toggles
export function AvailabilityGrid({ value, onChange }) {
  const toggle = (day, slot) => {
    const cur = value[day] || [];
    onChange({ ...value, [day]: cur.includes(slot) ? cur.filter((s) => s !== slot) : [...cur, slot] });
  };
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[420px] text-sm">
        <thead>
          <tr>
            <th className="w-24" />
            {DAYS.map(([k, l]) => <th key={k} className="pb-2 text-center text-xs font-medium uppercase tracking-wide text-sage">{l}</th>)}
          </tr>
        </thead>
        <tbody>
          {SLOTS.map(([sk, sl]) => (
            <tr key={sk}>
              <td className="py-1 pr-2 text-xs font-medium text-forest">{sl}</td>
              {DAYS.map(([dk, dl]) => {
                const on = (value[dk] || []).includes(sk);
                return (
                  <td key={dk} className="p-1 text-center">
                    <button type="button" onClick={() => toggle(dk, sk)} aria-pressed={on} aria-label={`${dl} ${sl}`}
                      className={`h-9 w-full rounded-lg border transition ${on ? 'border-sage bg-sage text-white' : 'border-cream-300 bg-white hover:border-sage'}`}>
                      {on ? '✓' : ''}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
