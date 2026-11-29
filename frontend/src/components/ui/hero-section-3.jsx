import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-chrome";

// The home page hero: one photo in a large rounded frame with a deep green
// tint, under a transparent header. A serif-italic eyebrow and a huge white
// headline sit on the left and the short intro and a green "Book a Free Consultation"
// pill on the right.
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
            {/* Headline bottom-left, intro and button bottom-right */}
            <div className="flex-1 flex flex-col justify-end pt-24 pb-10 sm:pb-14 lg:pb-20">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-12">
                <div>
                  <motion.p {...rise(0.05)} className="font-serif-accent text-[20px] sm:text-[24px] text-[#c5dc84] mb-3 sm:mb-4">
                    Hey, we're Voallen.
                  </motion.p>
                  <motion.h1
                    {...rise(0.1)}
                    className="font-display !text-white leading-[0.95] max-w-[11ch]"
                    style={{ fontSize: "clamp(3.1rem, min(8.6vw, 14vh), 8rem)" }}
                  >
                    <span className="hero-mark">Brighter</span> days with good company.
                  </motion.h1>
                </div>

                <motion.div {...rise(0.25)} className="lg:max-w-[340px] lg:pb-4">
                  <p className="text-[16px] sm:text-[18px] leading-[1.45] !text-white/85 mb-5">
                    Nonmedical companionship for adults of all ages and abilities in Bensalem, Bucks County, and nearby, with a personal update after every visit.
                  </p>
                  <Link
                    to="/contact"
                    className="group btn-green inline-flex items-center gap-3 rounded-full pl-5 pr-1.5 py-1.5 text-[15px]"
                    data-testid="hero-find-care"
                  >
                    Book a Free Consultation
                    <span className="pill-arrow">
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </motion.div>
              </div>
            </div>

          </div>
        </section>
      </div>
    </div>
  );
}
