import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-chrome";

// The home page hero: one full-bleed photo under a transparent header, a big
// bold headline in the bottom-left whose key words sit on black blocks, and
// the short intro with a "Find a companion" pill in the bottom-right. The
// header turns solid once the page scrolls.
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

      <section
        className="relative isolate overflow-hidden bg-[#2b2a24] h-[100svh] min-h-[620px] max-h-[1080px] text-white"
        data-testid="home-hero"
      >
        {/* Full-bleed photo */}
        <img
          src={hero.image}
          alt={hero.alt}
          className="absolute inset-0 -z-10 w-full h-full object-cover object-[58%_center] md:object-[60%_35%]"
          fetchpriority="high"
        />
        {/* Shade the top for the header and the bottom for the headline */}
        <div className="absolute inset-x-0 top-0 h-40 -z-10 bg-gradient-to-b from-black/40 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-[62%] -z-10 bg-gradient-to-t from-black/70 via-black/25 to-transparent" aria-hidden="true" />

        <div className="relative h-full max-w-[1360px] mx-auto px-5 sm:px-8">
          {/* Headline bottom-left, actions bottom-right */}
          <div className="absolute inset-x-5 sm:inset-x-8 bottom-8 sm:bottom-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-10">
            <motion.h1
              {...rise(0.1)}
              className="font-display text-white leading-[1.04] max-w-[11ch]"
              style={{ fontSize: "clamp(3.1rem, min(8.2vw, 13.5vh), 7.25rem)" }}
            >
              Proof of <span className="hero-mark">care,</span> not <span className="hero-mark">promises.</span>
            </motion.h1>

            <motion.div {...rise(0.25)} className="lg:pb-3 lg:max-w-[380px] lg:text-right">
              <p className="text-[16px] sm:text-[18px] leading-[1.45] !text-white/90 mb-5">
                Companionship visits across Philadelphia, with a note and photos after every one.
              </p>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Link
                  to="/agencies"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#ffffff] !text-[#0b0b0c] px-6 py-3 text-[15px] font-medium hover:bg-[#ececec] transition-colors"
                  data-testid="hero-find-care"
                >
                  Find a companion <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
