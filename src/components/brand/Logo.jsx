// KaiJodi logo: the supplied clasped-hands heart (public/logo.png, transparent background).
// The coral heart colour lives only in the logo; the UI itself uses the Forest & Cream palette.
// To swap in a vector/higher-resolution file, replace public/logo.png (or point `src` at an SVG).
export function LogoMark({ size = 40, className = '' }) {
  return (
    <img
      src="/logo.png"
      alt="KaiJodi logo"
      width={size}
      height={Math.round(size * 0.88)}
      className={`select-none object-contain ${className}`}
      draggable={false}
    />
  );
}

export default function Logo({ size = 38, light = false, showTagline = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark size={size} />
      <span className="leading-none">
        <span className={`block text-xl font-bold tracking-tight ${light ? 'text-cream' : 'text-forest'}`}>
          Kai<span className="text-gold">Jodi</span>
        </span>
        {showTagline && (
          <span className={`mt-1 block text-[10px] uppercase tracking-[0.18em] ${light ? 'text-cream/70' : 'text-sage'}`}>
            Joining Hands, Creating Impact
          </span>
        )}
      </span>
    </span>
  );
}
