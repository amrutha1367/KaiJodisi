import { LogoMark } from '../brand/Logo';
import { fmtDate } from '../../utils/format';

// Visual certificate preview (rendered as React text, so names cannot inject markup).
// DEMO: in production the certificate is a server-generated, signed PDF with a verification ID.
export default function Certificate({ cert }) {
  return (
    <div id="certificate-print" className="relative mx-auto aspect-[1.414/1] w-full overflow-hidden rounded-2xl border-[10px] border-forest bg-cream p-3 text-center">
      <div className="h-full rounded-lg border border-gold p-4 sm:p-8">
        <div className="flex flex-col items-center">
          <LogoMark size={44} />
          <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-sage sm:text-xs">KaiJodi · Certificate of Service</p>
          <p className="mt-3 text-[11px] text-ink/60 sm:mt-5 sm:text-sm">This certificate is proudly presented to</p>
          <p className="mt-1 text-xl font-bold text-forest sm:mt-2 sm:text-4xl">{cert.volunteerName}</p>
          <div className="mx-auto my-2 h-px w-24 bg-gold sm:my-4" />
          <p className="max-w-md text-[11px] leading-relaxed text-ink/75 sm:text-sm">
            for contributing <strong className="text-forest">{cert.hours} volunteer hours</strong> at <strong className="text-forest">{cert.eventTitle}</strong>, organised by {cert.ngo} on {fmtDate(cert.date)}.
          </p>
          <p className="mt-3 text-[10px] italic text-gold-600 sm:mt-6 sm:text-sm">Joining Hands, Creating Impact</p>
          <p className="mt-2 text-[9px] text-ink/40">Certificate ID: {cert.id.toUpperCase()} · demo preview, not verifiable</p>
        </div>
      </div>
    </div>
  );
}

// Builds a standalone SVG file for the demo download. Text is XML-escaped.
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function certificateSvg(c) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794" font-family="Poppins, Arial, sans-serif">
<rect width="1123" height="794" fill="#F7F4EA"/><rect x="20" y="20" width="1083" height="754" fill="none" stroke="#173F35" stroke-width="14"/>
<rect x="52" y="52" width="1019" height="690" fill="none" stroke="#D6A85F" stroke-width="2"/>
<text x="561" y="170" text-anchor="middle" font-size="20" letter-spacing="6" fill="#477A60" font-weight="600">KAIJODI · CERTIFICATE OF SERVICE</text>
<text x="561" y="260" text-anchor="middle" font-size="22" fill="#26352D">This certificate is proudly presented to</text>
<text x="561" y="350" text-anchor="middle" font-size="62" font-weight="700" fill="#173F35">${esc(c.volunteerName)}</text>
<line x1="451" x2="671" y1="385" y2="385" stroke="#D6A85F" stroke-width="3"/>
<text x="561" y="450" text-anchor="middle" font-size="24" fill="#26352D">for contributing ${esc(c.hours)} volunteer hours at</text>
<text x="561" y="500" text-anchor="middle" font-size="32" font-weight="600" fill="#173F35">${esc(c.eventTitle)}</text>
<text x="561" y="550" text-anchor="middle" font-size="20" fill="#26352D">organised by ${esc(c.ngo)} on ${esc(new Date(c.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }))}</text>
<text x="561" y="640" text-anchor="middle" font-size="22" font-style="italic" fill="#B88A42">Joining Hands, Creating Impact</text>
<text x="561" y="700" text-anchor="middle" font-size="13" fill="#26352D" opacity=".5">Certificate ID ${esc(c.id.toUpperCase())} · DEMO, not verifiable</text></svg>`;
}
