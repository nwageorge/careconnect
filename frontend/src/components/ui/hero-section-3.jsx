import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUp, ArrowRight, Camera } from "lucide-react";
import { SiteHeader } from "@/components/site-chrome";

// The home page hero: one full-bleed photo under a transparent header, with
// small frosted-glass cards floating over it (a visit update, a search pill
// and a visit note) and a big bold headline in the bottom-left whose key
// words sit on black blocks. The two main actions are pills in the
// bottom-right. The header turns solid once the page scrolls.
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
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/agencies?search=${encodeURIComponent(q)}` : "/agencies");
  };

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
          {/* Visit update, floating beside the faces */}
          <motion.div
            {...rise(0.35)}
            className="absolute right-5 left-5 bottom-[51%] sm:left-auto sm:right-8 sm:bottom-[52%] lg:bottom-[47%] sm:w-[330px]"
          >
            <div className="hero-glass rounded-full pl-2 pr-5 py-2 flex items-center gap-3" data-testid="hero-visit-update">
              <img
                src="/voallen/breakfast.jpg"
                alt=""
                className="w-10 h-10 rounded-full object-cover shrink-0 ring-2 ring-white/40"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-medium leading-tight truncate !text-white">Maria shared 4 photos from Ruth's visit</p>
                <p className="text-[12px] !text-white/70 leading-tight mt-0.5">Visit complete · 2m ago</p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff6b4a] shrink-0" aria-hidden="true" />
            </div>
          </motion.div>

          {/* Search pill and visit note, floating on the left */}
          <motion.div
            {...rise(0.5)}
            className="hidden md:block absolute left-8 bottom-[44%] lg:bottom-[41%] w-[360px]"
          >
            <form
              onSubmit={handleSearch}
              className="hero-glass rounded-full pl-5 pr-1.5 py-1.5 flex items-center gap-3"
              data-testid="hero-search-card"
            >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Find a companion in Philadelphia"
                aria-label="City, zip code or caregiver name"
                className="flex-1 min-w-0 bg-transparent text-[15px] !text-white placeholder:!text-white/75 outline-none py-2"
                data-testid="hero-search-input"
              />
              <button
                type="submit"
                aria-label="Search"
                className="w-9 h-9 shrink-0 rounded-full bg-[#ffffff] text-[#0b0b0c] grid place-items-center hover:bg-[#ececec] transition-colors"
                data-testid="hero-search-btn"
              >
                <ArrowUp className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </form>

            <div className="hero-glass mt-3 rounded-2xl p-2 pr-4 flex items-center gap-3">
              <img
                src="/voallen/photo-album.jpg"
                alt=""
                className="w-[72px] h-[54px] rounded-xl object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-medium leading-tight truncate !text-white">Afternoon walk in the park</p>
                <p className="text-[12px] !text-white/70 leading-tight mt-1 truncate">Visit note · today, 3:40 PM</p>
              </div>
              <span className="inline-flex items-center gap-1 text-[12px] text-white/85">
                <Camera className="w-3.5 h-3.5" /> 4
              </span>
            </div>
          </motion.div>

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
                <Link
                  to="/how-it-works"
                  className="inline-flex items-center rounded-full border border-white/85 text-white px-6 py-3 text-[15px] font-medium hover:bg-white/15 transition-colors"
                >
                  How it works
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
