import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium transition duration-200 disabled:cursor-not-allowed disabled:opacity-55 active:scale-[.98]';
const sizes = { sm: 'px-4 py-2 text-sm', md: 'px-6 py-2.5 text-sm', lg: 'px-8 py-3.5 text-base' };
const variants = {
  primary: 'bg-forest text-cream hover:bg-forest-700 shadow-sm hover:shadow-lift',
  sage: 'bg-sage text-white hover:bg-forest',
  gold: 'bg-gold text-forest hover:bg-gold-600 hover:text-white',
  outline: 'border border-forest/25 bg-white/60 text-forest hover:border-forest hover:bg-white',
  ghost: 'text-forest hover:bg-forest/5',
  danger: 'bg-white text-[#9B3B32] border border-[#9B3B32]/30 hover:bg-[#9B3B32] hover:text-white',
  light: 'bg-cream text-forest hover:bg-white',
};

export default function Button({ variant = 'primary', size = 'md', loading = false, icon: Icon, to, className = '', children, disabled, ...props }) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const inner = (
    <>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : Icon && <Icon className="h-4 w-4" aria-hidden />}
      {children}
    </>
  );
  if (to) return <Link to={to} className={cls} {...props}>{inner}</Link>;
  return (
    <button className={cls} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
      {inner}
    </button>
  );
}
