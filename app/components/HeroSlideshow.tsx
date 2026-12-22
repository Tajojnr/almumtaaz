"use client";

import Image from "next/image";

// Hero background: the school photo with a slow zoom, a deep-green overlay
// and a rising sun glow. Drop more photos into public/ and add them here
// if you want a slideshow later.
const HERO_IMAGE = "/hero-almumtaz.jpg";

export default function HeroSlideshow() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <Image
        src={HERO_IMAGE}
        alt=""
        fill
        priority
        sizes="100vw"
        quality={70}
        className="animate-[kenburns_28s_ease-in-out_infinite_alternate] object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#04150B]/90 via-[#025624]/75 to-[#04150B]/95" />

      {/* Rising sun, taken from the crest */}
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2">
        <div className="relative h-full w-full animate-sun-rise">
        <div className="absolute inset-0 animate-ray-spin opacity-30 [background:repeating-conic-gradient(from_0deg,#D4A526_0deg_3deg,transparent_3deg_15deg)] [mask-image:radial-gradient(circle,black_30%,transparent_70%)]" />
        <div className="absolute inset-24 rounded-full bg-[radial-gradient(circle,#EAF7C2_0%,#D4A526_45%,transparent_72%)] opacity-60 blur-xl" />
        </div>
      </div>
    </div>
  );
}
