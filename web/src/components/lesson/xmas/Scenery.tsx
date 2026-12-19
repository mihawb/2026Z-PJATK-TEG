/**
 * Wspólne tło świątecznej planszy: niebo z gwiazdami, księżyc, zaśnieżone wzgórza
 * i sanie z reniferami lecące z lewej do prawej w pętli.
 * Wszystko statyczne SVG + CSS (zero JS w przeglądarce), animacje wyłącza prefers-reduced-motion.
 */

// deterministyczny generator: ten sam wynik na serwerze i w przeglądarce (brak hydration mismatch)
export function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const SKY_STARS = Array.from({ length: 46 }, (_, i) => ({
  x: rand(i + 7) * 100,
  y: rand(i + 77) * 55,
  r: 0.6 + rand(i + 177) * 1.4,
  d: rand(i + 277) * 4,
}));

export function Sky() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {/* księżyc z poświatą */}
      <div className="absolute right-[8%] top-[12%] hidden size-32 rounded-full md:block"
        style={{ background: "radial-gradient(circle at 38% 35%, #fffdf3 0%, #f3ecd2 45%, #d9cfa9 100%)", boxShadow: "0 0 60px 20px rgb(255 240 200 / 0.18), 0 0 160px 60px rgb(147 194 255 / 0.12)" }} />
      <svg className="absolute inset-0 h-full w-full">
        {SKY_STARS.map((s, i) => (
          <circle key={i} className="xmas-twinkle" cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="#eef3ff" style={{ animationDelay: `${s.d}s` }} />
        ))}
      </svg>
    </div>
  );
}

export function Hills() {
  return (
    <svg aria-hidden viewBox="0 0 1440 260" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full md:h-56">
      <defs>
        <linearGradient id="xmas-hill-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9d8f5" stopOpacity="0.35" />
          <stop offset="1" stopColor="#5f77b0" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="xmas-hill-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef3ff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#93a9d8" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <path d="M0 120 C180 60 320 70 480 110 S820 40 1000 90 S1300 60 1440 100 V260 H0 Z" fill="url(#xmas-hill-back)" />
      {/* domki z zapalonymi oknami na dalszym wzgórzu */}
      {[[300, 88], [1120, 72]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`} opacity="0.85">
          <rect x="0" y="0" width="34" height="24" fill="#22305f" />
          <path d="M-5 1 L17 -16 L39 1 Z" fill="#eef3ff" />
          <rect className="xmas-window" x="7" y="8" width="8" height="8" fill="#ffc94d" style={{ animationDelay: `${i}s` }} />
          <rect className="xmas-window" x="20" y="8" width="8" height="8" fill="#ffc94d" style={{ animationDelay: `${i + 0.7}s` }} />
        </g>
      ))}
      <path d="M0 180 C220 130 420 150 640 175 S1060 120 1250 160 S1400 170 1440 165 V260 H0 Z" fill="url(#xmas-hill-front)" />
    </svg>
  );
}

/** Pas z saniami: przelatują przez całą szerokość planszy, wychodzą za prawą krawędź i wracają z lewej. */
export function SleighBand() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[5%] h-28">
      <div className="xmas-sleigh">
        <Sleigh />
      </div>
    </div>
  );
}

function Reindeer({ x, nose = false, phase = 0 }: { x: number; nose?: boolean; phase?: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="xmas-bob" style={{ animationDelay: `${phase}s` }}>
        {/* nogi za ciałem */}
        <g className="xmas-legs-back" style={{ animationDelay: `${phase}s` }}>
          <path d="M14 50 q-6 8 -12 14 M36 50 q6 6 12 11" stroke="#5a3418" strokeWidth="3.4" strokeLinecap="round" fill="none" />
        </g>
        <ellipse cx="26" cy="44" rx="21" ry="10" fill="url(#xmas-fur)" />
        <ellipse cx="22" cy="48" rx="12" ry="4" fill="#e7cfa6" opacity="0.55" />
        <path d="M5 40 q-6 -3 -4 -9 q4 3 6 7" fill="#e7cfa6" />
        <g className="xmas-legs-front" style={{ animationDelay: `${phase}s` }}>
          <path d="M18 51 q-3 8 -10 13 M32 51 q4 7 11 10" stroke="#6e4222" strokeWidth="3.4" strokeLinecap="round" fill="none" />
        </g>
        {/* szyja i głowa */}
        <path d="M40 40 q6 -10 10 -17" stroke="url(#xmas-fur)" strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M45 22 q9 -6 18 1 q2 5 -4 7 q-8 1 -14 -3 z" fill="url(#xmas-fur)" />
        <path d="M44 17 q-2 -9 -9 -13 M41 10 l-7 0 M48 15 q2 -10 9 -14 M53 7 l6 -2" stroke="#efdcb4" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <circle cx="52" cy="21" r="1.4" fill="#1b0e05" />
        <path d="M43 20 q-4 -2 -5 2 q3 1 5 0" fill="#7a4a24" />
        {nose ? (
          <>
            <circle cx="64" cy="25" r="7" fill="#ff3b4f" opacity="0.35" className="xmas-nose-glow" />
            <circle cx="64" cy="25" r="3.4" fill="#ff3b4f" className="xmas-nose" />
          </>
        ) : (
          <circle cx="64" cy="25" r="2.6" fill="#2a160a" />
        )}
        {/* uprząż */}
        <path d="M16 36 q10 6 22 2" stroke="#ffc94d" strokeWidth="2" fill="none" />
        <circle cx="28" cy="40" r="2" fill="#ffd970" />
      </g>
    </g>
  );
}

function Sleigh() {
  return (
    <svg viewBox="-150 -10 520 100" className="h-24 w-auto md:h-28">
      <defs>
        <linearGradient id="xmas-fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9773f" />
          <stop offset="1" stopColor="#7d4a22" />
        </linearGradient>
        <linearGradient id="xmas-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff4d5e" />
          <stop offset="1" stopColor="#9c1424" />
        </linearGradient>
        <linearGradient id="xmas-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffe9a3" />
          <stop offset="1" stopColor="#e0a526" />
        </linearGradient>
        <linearGradient id="xmas-trail" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#ffc94d" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffc94d" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* świecący ślad z iskier */}
      <path d="M-150 62 C-100 40 -60 80 -6 58" stroke="url(#xmas-trail)" strokeWidth="2.5" fill="none" className="xmas-trail" />
      {[[-24, 52], [-58, 70], [-92, 50], [-122, 62], [-40, 66]].map(([x, y], i) => (
        <path key={i} className="xmas-spark" d={`M${x} ${y - 5} L${x + 1.4} ${y - 1.4} L${x + 5} ${y} L${x + 1.4} ${y + 1.4} L${x} ${y + 5} L${x - 1.4} ${y + 1.4} L${x - 5} ${y} L${x - 1.4} ${y - 1.4} Z`} fill="#ffe9a3" style={{ animationDelay: `${i * 0.25}s` }} />
      ))}

      {/* lejce */}
      <path d="M96 44 C130 30 150 40 178 40 L300 40" stroke="#ffc94d" strokeWidth="1.4" fill="none" opacity="0.9" />

      <g className="xmas-bob" style={{ animationDelay: "0.3s" }}>
        {/* worek z prezentami */}
        <path d="M6 50 q-6 -26 14 -32 q22 -4 26 18 q2 12 -4 16 z" fill="#a8743f" />
        <rect x="14" y="12" width="12" height="10" rx="1.5" fill="#5ea3ff" transform="rotate(-12 20 17)" />
        <rect x="27" y="9" width="10" height="11" rx="1.5" fill="#3ee0a4" transform="rotate(10 32 14)" />
        {/* Mikołaj */}
        <rect x="48" y="26" width="30" height="22" rx="8" fill="url(#xmas-body)" />
        <path d="M72 32 q12 -2 22 8" stroke="#c4202f" strokeWidth="7" strokeLinecap="round" fill="none" />
        <circle cx="95" cy="41" r="4" fill="#2a1a10" />
        <circle cx="63" cy="18" r="10" fill="#f6cfae" />
        <path d="M53 20 q10 22 21 0 q-2 8 -10 10 q-8 -1 -11 -10 z" fill="#f4f7ff" />
        <path d="M57 19 q6 3 12 0" stroke="#f4f7ff" strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="66" cy="15" r="1.3" fill="#1b0e05" />
        <path d="M52 13 q4 -16 22 -10 q6 3 8 12 l-4 1 q-4 -8 -10 -6 z" fill="#e0303f" />
        <rect x="51" y="10" width="24" height="5" rx="2.5" fill="#f4f7ff" />
        <circle cx="80" cy="16" r="3.6" fill="#f4f7ff" />
        {/* kadłub sań */}
        <path d="M0 44 H90 q16 0 22 -16 q6 -6 10 0 q-6 34 -34 36 H16 Q-2 64 0 44 Z" fill="url(#xmas-body)" />
        <path d="M8 50 H86" stroke="url(#xmas-gold)" strokeWidth="2" />
        <path d="M14 58 q40 -6 70 0" stroke="#ffd970" strokeWidth="1" fill="none" opacity="0.6" />
        {/* płozy z zawijasem */}
        <path d="M-8 76 H104 q20 0 24 -14 q2 -8 -6 -8" stroke="url(#xmas-gold)" strokeWidth="3.6" fill="none" strokeLinecap="round" />
        <path d="M-8 76 q-8 0 -8 -8" stroke="url(#xmas-gold)" strokeWidth="3.6" fill="none" strokeLinecap="round" />
        <path d="M24 64 v12 M84 64 v12" stroke="url(#xmas-gold)" strokeWidth="3" />
      </g>

      <Reindeer x={170} phase={0.1} />
      <Reindeer x={236} phase={0.35} />
      <Reindeer x={302} phase={0.6} nose />
    </svg>
  );
}

export const SCENERY_CSS = `
.xmas-sleigh { position: absolute; left: 0; top: 0; width: max-content; animation: xmas-fly 15s linear infinite; }
@keyframes xmas-fly {
  0% { transform: translate3d(-105%, 24px, 0) rotate(-3deg); }
  30% { transform: translate3d(calc(30vw - 50%), 0, 0) rotate(-1deg); }
  60% { transform: translate3d(calc(60vw - 50%), 28px, 0) rotate(2deg); }
  100% { transform: translate3d(100vw, 0, 0) rotate(-2deg); }
}
.xmas-bob { animation: xmas-bob 0.9s ease-in-out infinite alternate; }
@keyframes xmas-bob { to { transform: translateY(-3px); } }
.xmas-legs-front, .xmas-legs-back { transform-box: fill-box; transform-origin: 50% 0; animation: xmas-gallop 0.45s ease-in-out infinite alternate; }
.xmas-legs-back { animation-direction: alternate-reverse; }
@keyframes xmas-gallop { from { transform: rotate(-14deg); } to { transform: rotate(16deg); } }
.xmas-nose { animation: xmas-blink 1.1s ease-in-out infinite; }
.xmas-nose-glow { animation: xmas-blink 1.1s ease-in-out infinite; }
@keyframes xmas-blink { 50% { opacity: 0.3; } }
.xmas-spark { transform-box: fill-box; transform-origin: center; animation: xmas-spark 1.2s ease-in-out infinite; }
@keyframes xmas-spark { 0%,100% { opacity: 0.1; transform: scale(0.4) rotate(0deg); } 50% { opacity: 1; transform: scale(1.1) rotate(45deg); } }
.xmas-trail { stroke-dasharray: 6 7; animation: xmas-dash 0.8s linear infinite; }
@keyframes xmas-dash { to { stroke-dashoffset: -13; } }
.xmas-twinkle { animation: xmas-blink 3s ease-in-out infinite; }
.xmas-window { animation: xmas-window 4s ease-in-out infinite; }
@keyframes xmas-window { 50% { opacity: 0.55; } }
.xmas-light { animation: xmas-light 1.6s ease-in-out infinite; }
@keyframes xmas-light { 0%,100% { opacity: 1; } 50% { opacity: 0.25; } }
.xmas-star-rays { transform-box: fill-box; transform-origin: center; animation: xmas-rays 8s linear infinite; }
@keyframes xmas-rays { to { transform: rotate(360deg); } }
.xmas-star-core { transform-box: fill-box; transform-origin: center; animation: xmas-pulse 2.4s ease-in-out infinite; }
@keyframes xmas-pulse { 50% { transform: scale(1.12); } }
@media (prefers-reduced-motion: reduce) {
  .xmas-bob, .xmas-legs-front, .xmas-legs-back, .xmas-nose, .xmas-nose-glow, .xmas-spark,
  .xmas-trail, .xmas-twinkle, .xmas-window, .xmas-light, .xmas-star-rays, .xmas-star-core { animation: none; }
  .xmas-sleigh { animation: none; transform: translate3d(calc(50vw - 50%), 0, 0); }
}
`;
