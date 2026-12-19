"use client";

import { useMemo } from "react";
import { Particles, ParticlesProvider } from "@tsparticles/react";
import type { ISourceOptions } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

/**
 * Śnieg z tsParticles: płatki o różnej wielkości i prędkości (głębia),
 * rozsuwają się pod kursorem. Canvas tylko w obrębie planszy.
 */
export function ParticleSnow() {
  const options = useMemo<ISourceOptions>(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: "transparent" } },
      fpsLimit: 60,
      detectRetina: true,
      pauseOnOutsideViewport: true,
      particles: {
        number: { value: 170, density: { enable: true } },
        paint: { fill: { enable: true, color: { value: "#eef3ff" } } },
        shape: { type: "circle" },
        opacity: { value: { min: 0.25, max: 0.9 } },
        size: { value: { min: 1, max: 4.5 } },
        move: {
          enable: true,
          direction: "bottom",
          speed: { min: 0.4, max: 1.8 },
          drift: { min: -0.6, max: 0.6 },
          straight: false,
          size: true,
          outModes: "out",
        },
      },
      interactivity: {
        events: { onHover: { enable: true, mode: "repulse" } },
        modes: { repulse: { distance: 110, speed: 0.6 } },
      },
    }),
    [],
  );

  return (
    <ParticlesProvider init={loadSlim}>
      <Particles id="xmas-snow" options={options} className="pointer-events-auto absolute inset-0 motion-reduce:hidden" />
    </ParticlesProvider>
  );
}
