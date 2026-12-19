import { rand } from "./Scenery";

/** Choinka w SVG: trzy piętra gałęzi z gradientem i śniegiem, światełka falą, gwiazda z promieniami. */

const TIERS = [
  { top: 46, bottom: 120, half: 46 },
  { top: 84, bottom: 186, half: 70 },
  { top: 130, bottom: 258, half: 96 },
];

// "postrzępiony" dół piętra: łuki między gałązkami
function tierPath({ top, bottom, half }: (typeof TIERS)[number]) {
  const n = 6;
  const left = 120 - half;
  const w = (half * 2) / n;
  let d = `M120 ${top} L${120 + half} ${bottom}`;
  for (let i = n - 1; i >= 0; i--) {
    const x = left + i * w;
    d += ` Q${x + w / 2} ${bottom + 12} ${x} ${bottom}`;
  }
  return d + " Z";
}

const LIGHT_COLORS = ["#ffc94d", "#ff7a8a", "#2fd8e8", "#5ea3ff", "#3ee0a4", "#ff8fb1"];

// światełka rozłożone wzdłuż trzech girland (krzywe Béziera)
const GARLANDS = [
  { p0: [82, 104], c: [120, 130], p1: [160, 100] },
  { p0: [62, 164], c: [120, 200], p1: [182, 160] },
  { p0: [40, 236], c: [120, 272], p1: [204, 230] },
];

const LIGHTS = GARLANDS.flatMap((g, gi) =>
  Array.from({ length: 7 + gi * 2 }, (_, i) => {
    const t = (i + 0.5) / (7 + gi * 2);
    const x = (1 - t) ** 2 * g.p0[0] + 2 * (1 - t) * t * g.c[0] + t ** 2 * g.p1[0];
    const y = (1 - t) ** 2 * g.p0[1] + 2 * (1 - t) * t * g.c[1] + t ** 2 * g.p1[1];
    return { x, y, c: LIGHT_COLORS[(i + gi) % LIGHT_COLORS.length], d: (i * 0.18 + gi * 0.4) % 1.6 };
  }),
);

const BAUBLES = Array.from({ length: 10 }, (_, i) => {
  const tier = TIERS[i % 3];
  const ty = tier.top + 30 + rand(i + 900) * (tier.bottom - tier.top - 38);
  const spread = ((ty - tier.top) / (tier.bottom - tier.top)) * tier.half * 0.8;
  return { x: 120 + (rand(i + 950) - 0.5) * 2 * spread, y: ty, c: LIGHT_COLORS[(i * 2) % LIGHT_COLORS.length] };
});

export function FancyTree({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 320" className={className} role="img" aria-label="Ubrana choinka ze światełkami">
      <defs>
        <linearGradient id="xt-green" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2fbf7a" />
          <stop offset="0.55" stopColor="#168a55" />
          <stop offset="1" stopColor="#0c5a38" />
        </linearGradient>
        <radialGradient id="xt-bauble" cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="xt-glow">
          <stop offset="0" stopColor="#ffe9a3" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffe9a3" stopOpacity="0" />
        </radialGradient>
        <filter id="xt-blur" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="2.2" /></filter>
      </defs>

      {/* poświata pod drzewkiem */}
      <ellipse cx="120" cy="296" rx="110" ry="14" fill="#93c2ff" opacity="0.18" />

      <rect x="108" y="250" width="24" height="34" rx="3" fill="#6b3f1f" />
      {TIERS.slice().reverse().map((t, i) => (
        <g key={i}>
          <path d={tierPath(t)} fill="url(#xt-green)" />
          {/* śnieg na krawędziach */}
          <path d={`M${120 - t.half * 0.55} ${t.top + (t.bottom - t.top) * 0.55} q${t.half * 0.25} 8 ${t.half * 0.5} -2`} stroke="#eef3ff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
          <path d={`M${120 + t.half * 0.15} ${t.top + (t.bottom - t.top) * 0.4} q${t.half * 0.2} 6 ${t.half * 0.4} 0`} stroke="#eef3ff" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />
        </g>
      ))}

      {GARLANDS.map((g, i) => (
        <path key={i} d={`M${g.p0} Q${g.c} ${g.p1}`} stroke="#1a2a5c" strokeWidth="1.2" fill="none" opacity="0.8" />
      ))}

      {BAUBLES.map((b, i) => (
        <g key={i}>
          <circle cx={b.x} cy={b.y} r="7" fill={b.c} />
          <circle cx={b.x} cy={b.y} r="7" fill="url(#xt-bauble)" />
          <rect x={b.x - 2} y={b.y - 9.5} width="4" height="3" fill="#ffd970" />
        </g>
      ))}

      {LIGHTS.map((l, i) => (
        <g key={i} className="xmas-light" style={{ animationDelay: `${l.d}s` }}>
          <circle cx={l.x} cy={l.y} r="5" fill={l.c} filter="url(#xt-blur)" />
          <circle cx={l.x} cy={l.y} r="2.4" fill={l.c} />
        </g>
      ))}

      {/* gwiazda */}
      <g>
        <circle cx="120" cy="34" r="26" fill="url(#xt-glow)" />
        <g className="xmas-star-rays" opacity="0.6">
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M120 34 L118.5 4 L121.5 4 Z" fill="#ffe9a3" transform={`rotate(${i * 45} 120 34)`} />
          ))}
        </g>
        <polygon className="xmas-star-core" points="120,14 126,28 141,28 129,37 134,52 120,43 106,52 111,37 99,28 114,28" fill="#ffc94d" stroke="#fff2c4" strokeWidth="1" />
      </g>

      {/* prezenty */}
      <g>
        <rect x="34" y="268" width="46" height="34" rx="4" fill="#ff7a8a" />
        <rect x="53" y="268" width="8" height="34" fill="#ffc94d" />
        <path d="M57 268 q-14 -14 -18 -2 q6 4 18 2 q14 -14 18 -2 q-6 4 -18 2" fill="#ffc94d" />
        <rect x="160" y="276" width="40" height="26" rx="4" fill="#5ea3ff" />
        <rect x="176" y="276" width="7" height="26" fill="#eef3ff" />
        <rect x="140" y="288" width="22" height="16" rx="3" fill="#3ee0a4" />
        <rect x="149" y="288" width="4" height="16" fill="#eef3ff" />
      </g>
    </svg>
  );
}
