"use client";

import { Lottie } from "lottie-react";

/**
 * Animacja Lottie (własny plik, budowany w kodzie): prezent podskakuje, wieczko wyskakuje,
 * wylatują gwiazdki i serduszka, wieczko wraca. 120 klatek, pętla.
 */

type V = number | number[];
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).concat(1);
const ease = { i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } };
const st = (v: V) => ({ a: 0, k: v });
// klatki kluczowe [klatka, wartość]
const anim = (kf: [number, V][]) => ({
  a: 1,
  k: kf.map(([t, s]) => ({ t, s: Array.isArray(s) ? s : [s], ...ease })),
});

const tr = () => ({ ty: "tr", p: st([0, 0]), a: st([0, 0]), s: st([100, 100]), r: st(0), o: st(100), sk: st(0), sa: st(0) });
const rect = (w: number, h: number, x: number, y: number, r: number, c: string) => ({
  ty: "gr",
  it: [{ ty: "rc", d: 1, s: st([w, h]), p: st([x, y]), r: st(r) }, { ty: "fl", c: st(hex(c)), o: st(100), r: 1 }, tr()],
});
const star = (c: string, outer = 12) => ({
  ty: "gr",
  it: [
    { ty: "sr", sy: 1, d: 1, pt: st(5), p: st([0, 0]), r: st(0), ir: st(outer * 0.45), is: st(0), or: st(outer), os: st(0) },
    { ty: "fl", c: st(hex(c)), o: st(100), r: 1 },
    tr(),
  ],
});
const dot = (c: string, size: number) => ({
  ty: "gr",
  it: [{ ty: "el", d: 1, s: st([size, size]), p: st([0, 0]) }, { ty: "fl", c: st(hex(c)), o: st(100), r: 1 }, tr()],
});

const OP = 120;
const layer = (ind: number, nm: string, ks: Record<string, unknown>, shapes: unknown[], parent?: number) => ({
  ddd: 0, ind, ty: 4, nm, sr: 1, ao: 0, ip: 0, op: OP, st: 0, bm: 0, ...(parent ? { parent } : {}),
  ks: { o: st(100), r: st(0), a: st([0, 0, 0]), s: st([100, 100, 100]), p: st([0, 0, 0]), ...ks },
  shapes,
});

// cząstki wylatujące z prezentu
const BURST = [
  { dx: -70, dy: -110, c: "#ffc94d", kind: "star" },
  { dx: 70, dy: -115, c: "#2fd8e8", kind: "star" },
  { dx: -20, dy: -150, c: "#ff8fb1", kind: "dot" },
  { dx: 30, dy: -140, c: "#ffe9a3", kind: "star" },
  { dx: -95, dy: -55, c: "#3ee0a4", kind: "dot" },
  { dx: 98, dy: -60, c: "#ff7a8a", kind: "star" },
  { dx: 0, dy: -175, c: "#ffc94d", kind: "star" },
];

const BOX = [150, 220];
const particles = BURST.map((b, i) =>
  layer(10 + i, `p${i}`, {
    p: anim([[36, [BOX[0], 170, 0]], [80, [BOX[0] + b.dx, 170 + b.dy, 0]]]),
    s: anim([[34, [0, 0, 100]], [46, [120, 120, 100]], [80, [60, 60, 100]]]),
    o: anim([[34, 0], [40, 100], [70, 100], [84, 0]]),
    r: anim([[36, 0], [84, i % 2 ? 180 : -180]]),
  }, [b.kind === "star" ? star(b.c, 16) : dot(b.c, 14)]),
);

const data = {
  v: "5.7.4", fr: 30, ip: 0, op: OP, w: 300, h: 300, nm: "prezent", ddd: 0, assets: [],
  layers: [
    ...particles,
    // wieczko (rodzic: pudełko, więc podskakuje razem z nim)
    layer(2, "wieczko", {
      p: anim([[0, [0, -46, 0]], [30, [0, -46, 0]], [42, [10, -110, 0]], [86, [10, -110, 0]], [100, [0, -46, 0]]]),
      r: anim([[30, 0], [42, 18], [86, 18], [100, 0]]),
    }, [
      rect(18, 22, 0, -6, 0, "#ffc94d"),
      // kokarda
      { ty: "gr", it: [{ ty: "el", d: 1, s: st([30, 20]), p: st([-14, -22]) }, { ty: "el", d: 1, s: st([30, 20]), p: st([14, -22]) }, { ty: "fl", c: st(hex("#ffc94d")), o: st(100), r: 1 }, tr()] },
      rect(104, 22, 0, -6, 5, "#ff4d5e"),
    ], 1),
    // pudełko: przysiad i podskok
    layer(1, "pudelko", {
      p: anim([[0, [BOX[0], BOX[1], 0]], [18, [BOX[0], BOX[1], 0]], [26, [BOX[0], BOX[1] - 14, 0]], [34, [BOX[0], BOX[1], 0]], [100, [BOX[0], BOX[1], 0]]]),
      s: anim([[0, [100, 100, 100]], [16, [112, 86, 100]], [26, [94, 110, 100]], [34, [100, 100, 100]]]),
      r: anim([[0, 0], [6, -4], [12, 4], [18, 0]]),
    }, [
      rect(18, 70, 0, 0, 0, "#ffc94d"),
      rect(92, 70, 0, 0, 6, "#e0303f"),
    ]),
  ],
};

export function GiftLottie({ className }: { className?: string }) {
  return (
    <div className={className} role="img" aria-label="Animowany prezent">
      <Lottie src={data} autoplay loop />
    </div>
  );
}
