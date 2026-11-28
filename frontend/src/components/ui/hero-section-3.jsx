import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-chrome";

// The home page hero: one photo in a large rounded frame with a deep green
// tint, under a transparent header. A serif-italic eyebrow and a huge white
// headline sit on the left, the short intro and a green "Find a companion"
// pill on the right, and a numbered list of services runs along the bottom.
// The header turns solid once the page scrolls.
const hero = {
  image: "/voallen/hero-walk.jpg",
  alt: "An older woman walking arm in arm with a smiling companion in an autumn park.",
};

const services = [
  "Friendly companionship",
  "Birthdays & special days",
  "Hospice companionship",
  "Family video calls",
];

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
          {/* Photo with a deep green tint */}
          <img
            src={hero.image}
            alt={hero.alt}
            className="absolute inset-0 -z-10 w-full h-full object-cover object-[60%_center] md:object-[60%_35%]"
            fetchpriority="high"
          />
          <div className="absolute inset-0 -z-10 bg-[#1f3a1c]/45 mix-blend-multiply" aria-hidden="true" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#152012]/70 via-[#152012]/20 to-transparent" aria-hidden="true" />
          <div className="absolute inset-x-0 top-0 h-40 -z-10 bg-gradient-to-b from-[#101a0d]/55 to-transparent" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 h-[55%] -z-10 bg-gradient-to-t from-[#101a0d]/90 via-[#101a0d]/35 to-transparent" aria-hidden="true" />

          <div className="relative h-full max-w-[1360px] mx-auto px-5 sm:px-10 flex flex-col">
            {/* Headline block, vertically centred in the space above the list */}
            <div className="flex-1 flex flex-col justify-end lg:justify-center pt-24 pb-8 lg:pb-0">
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
                    Proof of <span className="hero-mark">care,</span> not promises.
                  </motion.h1>
                </div>

                <motion.div {...rise(0.25)} className="lg:max-w-[340px] lg:pb-4">
                  <p className="text-[16px] sm:text-[18px] leading-[1.45] !text-white/85 mb-5">
                    Companionship visits across Philadelphia, with a note and photos after every one.
                  </p>
                  <Link
                    to="/agencies"
                    className="group btn-green inline-flex items-center gap-3 rounded-full pl-5 pr-1.5 py-1.5 text-[15px]"
                    data-testid="hero-find-care"
                  >
                    Find a companion
                    <span className="pill-arrow">
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </motion.div>
              </div>
            </div>

            {/* Numbered services along the bottom */}
            <motion.ol
              {...rise(0.4)}
              className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 border-t border-white/20 pt-5 pb-6 sm:pb-8 mt-2"
            >
              {services.map((s, i) => (
                <li key={s} className="flex flex-col gap-1">
                  <span className="font-serif-accent text-[15px] text-[#c5dc84]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[14px] sm:text-[15px] font-medium text-white/90">{s}</span>
                </li>
              ))}
            </motion.ol>
          </div>
        </section>
      </div>
    </div>
  );
}
