"use client";

import dynamic from "next/dynamic";
import { Hills, SCENERY_CSS, SleighBand, Sky } from "./xmas/Scenery";
import { FancyTree } from "./xmas/FancyTree";
import { XmasJokes } from "./xmas/XmasJokes";

/**
 * Świąteczna niespodzianka na koniec zajęć: niebo, sanie z reniferami, choinka w SVG,
 * prezent w Lottie i śnieg z tsParticles (rozsuwa się pod kursorem).
 * Biblioteki ładowane tylko w przeglądarce, tylko na tej planszy.
 */
const ParticleSnow = dynamic(() => import("./xmas/ParticleSnow").then((m) => m.ParticleSnow), { ssr: false });
const GiftLottie = dynamic(() => import("./xmas/GiftLottie").then((m) => m.GiftLottie), { ssr: false });

export function ChristmasFinale() {
  return (
    <>
      <style>{SCENERY_CSS}</style>
      <Sky />
      <Hills />
      <ParticleSnow />
      <SleighBand />

      <div className="relative grid items-center gap-10 pb-20 pt-24 md:grid-cols-[auto_1fr] md:pb-12 md:pt-28">
        <div className="relative mx-auto">
          <FancyTree className="h-72 w-auto md:h-[26rem]" />
          <GiftLottie className="absolute -bottom-6 -right-16 size-36 md:-right-24 md:size-44" />
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            <span className="text-gradient">Wesołych Świąt</span>
            <br />
            Merry Christmas!
          </h2>
          <p className="mt-4 text-lg text-fg-muted">Spokojnych świąt i szczęśliwego Nowego Roku. Do zobaczenia na skillathonie!</p>
          <div className="mt-6 text-left">
            <XmasJokes />
          </div>
        </div>
      </div>
    </>
  );
}
