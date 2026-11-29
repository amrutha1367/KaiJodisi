import { useEffect, useRef, useState } from 'react';
import { Camera, CameraOff } from 'lucide-react';
import Button from '../ui/Button';

// Camera scanner using the browser BarcodeDetector API where available (Chrome/Edge/Android).
// It only READS a code string and hands it to onCode. The backend decides if it is valid.
export default function QRScanner({ onCode, disabled }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [active, setActive] = useState(false);
  const [error, setError] = useState('');
  const supported = typeof window !== 'undefined' && 'BarcodeDetector' in window;

  const stop = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setActive(false);
  };

  const start = async () => {
    setError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      streamRef.current = stream;
      setActive(true);
      requestAnimationFrame(() => { if (videoRef.current) { videoRef.current.srcObject = stream; videoRef.current.play(); } });
    } catch {
      setError('Camera permission was denied or no camera is available. Enter the code manually instead.');
    }
  };

  useEffect(() => {
    if (!active || !supported) return undefined;
    // eslint-disable-next-line no-undef
    const detector = new BarcodeDetector({ formats: ['qr_code'] });
    let raf; let done = false;
    const tick = async () => {
      if (done) return;
      try {
        const codes = videoRef.current ? await detector.detect(videoRef.current) : [];
        if (codes[0]?.rawValue) { done = true; stop(); onCode(codes[0].rawValue); return; }
      } catch { /* keep scanning */ }
      raf = setTimeout(tick, 300);
    };
    tick();
    return () => { done = true; clearTimeout(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, supported]);

  useEffect(() => stop, []);

  return (
    <div>
      <div className="relative mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-3xl bg-forest">
        {active ? (
          <>
            <video ref={videoRef} playsInline muted className="h-full w-full object-cover" />
            <div aria-hidden className="absolute inset-6 rounded-2xl border-2 border-gold/80" />
            <div aria-hidden className="absolute inset-x-6 h-0.5 animate-scan bg-gold shadow-[0_0_12px_#D6A85F]" />
          </>
        ) : (
          <div className="grid h-full place-items-center p-6 text-center text-cream/70">
            <div><CameraOff className="mx-auto mb-3 h-10 w-10 text-gold" /><p className="text-sm">{supported ? 'Point your camera at the event QR code.' : 'Live scanning is not supported in this browser. Use manual entry below.'}</p></div>
          </div>
        )}
      </div>
      <div className="mt-4 flex justify-center">
        {active ? <Button variant="outline" size="sm" onClick={stop}>Stop camera</Button>
          : <Button size="sm" icon={Camera} onClick={start} disabled={!supported || disabled}>Start scanning</Button>}
      </div>
      {error && <p role="alert" className="mt-3 text-center text-xs text-[#9B3B32]">{error}</p>}
    </div>
  );
}
