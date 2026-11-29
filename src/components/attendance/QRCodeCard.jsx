import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Timer } from 'lucide-react';

// Renders a QR for a code issued by the SERVER. The code is short-lived and bound to one event.
// The QR itself proves nothing: the backend validates it when a volunteer submits it.
export default function QRCodeCard({ code, expiresAt, title }) {
  const [left, setLeft] = useState(() => Math.max(0, expiresAt - Date.now()));
  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, expiresAt - Date.now())), 1000);
    return () => clearInterval(t);
  }, [expiresAt]);
  const m = Math.floor(left / 60000); const s = Math.floor((left % 60000) / 1000);
  const expired = left === 0;

  return (
    <div className="mx-auto w-full max-w-xs text-center">
      <div className={`relative rounded-3xl border-2 border-dashed p-5 transition ${expired ? 'border-[#9B3B32]/40 opacity-50' : 'border-sage bg-white'}`}>
        <QRCodeSVG value={code} size={220} level="M" fgColor="#173F35" bgColor="#FFFFFF" includeMargin className="mx-auto h-auto w-full" />
        {expired && <span className="absolute inset-0 grid place-items-center text-sm font-semibold text-[#9B3B32]">Expired</span>}
      </div>
      <p className="mt-4 text-sm font-medium text-forest">{title}</p>
      <p className="mt-1 break-all font-mono text-xs text-ink/55">{code}</p>
      <p className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${expired ? 'bg-[#9B3B32]/10 text-[#7d2f28]' : 'bg-sage-100 text-forest'}`}>
        <Timer className="h-3.5 w-3.5" /> {expired ? 'Code expired' : `Valid for ${m}:${String(s).padStart(2, '0')}`}
      </p>
    </div>
  );
}
