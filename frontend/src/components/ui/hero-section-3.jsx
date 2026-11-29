import React from "react";
import { motion } from "framer-motion";
import { SiteHeader } from "@/components/site-chrome";

// The home page hero, styled like the Stories hero: one photo in a large
// rounded frame with a deep green tint, under a transparent header. "Brighter
// days" in light-green serif italic over a huge white "with good company." on
// the left, and a bold one-line intro with a softer line under it on the
// right. No button: "Book a free consultation" lives in the header.
// The header turns solid once the page scrolls.
const hero = {
  image: "/voallen/hero-walk.jpg",
  alt: "An older woman walking arm in arm with a smiling companion in an autumn park.",
};


const ease = { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] };
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { ...ease, delay },
});

export default function HeroSection3() {
  return (
    <div className="w-full antialiased relative">
      <SiteHeader overlay />

      <div className="px-2.5 sm:px-3 pt-2.5 sm:pt-3">
        <section
          className="relative isolate overflow-hidden rounded-[28px] sm:rounded-[40px] bg-[#1c2617] h-[calc(100svh-20px)] min-h-[640px] max-h-[1040px] text-white"
          data-testid="home-hero"
        >
          {/* Photo with a deep green tint. On phones the photo fills the top
              part of the frame, framed wide enough to show both people, and
              fades into deep green where the headline sits. */}
          <div className="absolute inset-x-0 top-0 h-[58%] md:inset-0 md:h-full -z-10">
            <img
              src={hero.image}
              alt={hero.alt}
              className="w-full h-full object-cover object-[88%_25%] md:object-[85%_35%] lg:object-[60%_35%]"
              fetchpriority="high"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-[#1c2617] md:hidden" aria-hidden="true" />
          </div>
          <div className="absolute inset-0 -z-10 bg-[#1f3a1c]/45 mix-blend-multiply" aria-hidden="true" />
          <div className="absolute inset-0 -z-10 hidden md:block bg-gradient-to-r from-[#152012]/70 via-[#152012]/20 to-transparent" aria-hidden="true" />
          <div className="absolute inset-x-0 top-0 h-40 -z-10 bg-gradient-to-b from-[#101a0d]/55 to-transparent" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 h-[55%] -z-10 bg-gradient-to-t from-[#101a0d]/90 via-[#101a0d]/35 to-transparent" aria-hidden="true" />

          <div className="relative h-full max-w-[1360px] mx-auto px-5 sm:px-10 flex flex-col">
            {/* Headline bottom-left, intro bottom-right, as on the Stories hero */}
            <div className="flex-1 flex flex-col justify-end pt-24 pb-10 sm:pb-14 lg:pb-20">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-12">
                <div>
                  <motion.p
                    {...rise(0.05)}
                    className="font-serif-accent text-[28px] sm:text-[36px] lg:text-[44px] leading-none text-[#c5dc84] mb-2 sm:mb-3"
                  >
                    Brighter days
                  </motion.p>
                  <motion.h1
                    {...rise(0.1)}
                    className="font-display !text-white leading-[0.92] max-w-[9ch]"
                    style={{ fontSize: "clamp(3.4rem, min(10vw, 16vh), 9rem)" }}
                  >
                    with good company.
                  </motion.h1>
                </div>

                <motion.div {...rise(0.25)} className="lg:max-w-[360px] lg:pb-4">
                  <p className="text-lg sm:text-xl font-semibold leading-snug !text-white mb-1.5">
                    Nonmedical companionship for adults of all ages and abilities
                  </p>
                  <p className="text-[15px] sm:text-base leading-relaxed !text-white/80">
                    In Bensalem, Bucks County, and nearby, with a personal update after every visit.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
