// Small dependency-free SVG charts in the brand palette.

export function BarChart({ data, height = 220, unit = '' }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const w = 100 / data.length;
  return (
    <svg viewBox={`0 0 100 ${height / 4}`} preserveAspectRatio="none" className="w-full" style={{ height }} role="img" aria-label={`Bar chart: ${data.map((d) => `${d.label} ${d.value}${unit}`).join(', ')}`}>
      {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2="100" y1={(height / 4) * g} y2={(height / 4) * g} stroke="#E4DEC8" strokeWidth=".3" vectorEffect="non-scaling-stroke" />)}
      {data.map((d, i) => {
        const h = (d.value / max) * (height / 4 - 10);
        return <rect key={d.label} x={i * w + w * 0.2} y={height / 4 - h - 6} width={w * 0.6} height={h} rx="1.2" fill={i === data.length - 1 ? '#D6A85F' : '#477A60'} />;
      })}
    </svg>
  );
}

export function BarChartLabels({ data }) {
  return (
    <div className="mt-2 flex text-xs text-ink/55">
      {data.map((d) => (
        <div key={d.label} className="flex-1 text-center">
          <div className="font-medium text-forest">{d.value}</div>{d.label}
        </div>
      ))}
    </div>
  );
}

export function HBars({ data, colors = ['#173F35', '#477A60', '#6B9A82', '#D6A85F', '#B88A42', '#C9DDD0'] }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <ul className="space-y-3">
      {data.map((d, i) => (
        <li key={d.label}>
          <div className="mb-1 flex justify-between text-sm"><span className="text-ink/80">{d.label}</span><span className="font-medium text-forest">{d.value}{d.capacity ? ` / ${d.capacity}` : ''}</span></div>
          <div className="h-2.5 overflow-hidden rounded-full bg-cream-300/60">
            <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(d.value / (d.capacity || max)) * 100}%`, background: colors[i % colors.length] }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Donut({ data, size = 170, centerLabel, centerValue }) {
  const colors = ['#173F35', '#477A60', '#6B9A82', '#D6A85F', '#B88A42', '#C9DDD0', '#1E4B40'];
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const r = 52; const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="flex flex-wrap items-center gap-6">
      <svg width={size} height={size} viewBox="0 0 140 140" role="img" aria-label={`Share by category: ${data.map((d) => `${d.label} ${d.value}`).join(', ')}`}>
        <g transform="rotate(-90 70 70)">
          <circle cx="70" cy="70" r={r} fill="none" stroke="#EFEADA" strokeWidth="18" />
          {data.map((d, i) => {
            const len = (d.value / total) * c;
            const el = <circle key={d.label} cx="70" cy="70" r={r} fill="none" stroke={colors[i % colors.length]} strokeWidth="18" strokeDasharray={`${Math.max(len - 1.5, 0)} ${c}`} strokeDashoffset={-offset} />;
            offset += len; return el;
          })}
        </g>
        <text x="70" y="68" textAnchor="middle" className="fill-forest text-[20px] font-semibold">{centerValue}</text>
        <text x="70" y="84" textAnchor="middle" className="fill-ink/60 text-[8px]">{centerLabel}</text>
      </svg>
      <ul className="space-y-1.5 text-sm">
        {data.map((d, i) => (
          <li key={d.label} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: colors[i % colors.length] }} />{d.label}<span className="ml-1 text-ink/50">{d.value}</span></li>
        ))}
      </ul>
    </div>
  );
}
