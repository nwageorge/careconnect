import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, ShieldCheck, Camera, MapPin, HeartHandshake, Home, Clock } from "lucide-react";
import { CONTACT_PHONE_HREF } from "@/components/voallen-sections";

// Home page sections in the cream-and-olive "portfolio" style: a trust strip
// under the hero, an About split with a tall portrait, an approach bento grid,
// a three photo "Behind the visits" row, visit
// plans, and a full-bleed values band with glass cards. The Stories page
// (StoriesPage in stories-page.jsx) reuses PillLink and SectionHead.

export const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { type: "spring", stiffness: 100, damping: 20 },
};

// Green pill with a round arrow badge at the end, like "Get in touch".
// tone: "green" (default), "ink" or "light" (white pill, for photos).
export const PillLink = ({ to, href, children, tone = "green", className = "", ...rest }) => {
  const toneClass =
    tone === "ink"
      ? "btn-primary"
      : tone === "light"
      ? "bg-[#ffffff] !text-[#14170f] hover:bg-[#f0ede4] transition-colors font-medium"
      : "btn-green";
  const cls = `group inline-flex items-center gap-3 rounded-full pl-5 pr-1.5 py-1.5 text-[15px] ${toneClass} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className="pill-arrow" style={tone === "light" ? { backgroundColor: "#5e7d1f", color: "#ffffff" } : undefined}>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </>
  );
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>;
  return <Link to={to} className={cls} {...rest}>{inner}</Link>;
};

// Eyebrow on the left, headline under it, and a short paragraph on the right.
export const SectionHead = ({ eyebrow, title, aside, children, className = "" }) => (
  <motion.div {...reveal} className={`grid lg:grid-cols-[1.1fr_1fr] gap-6 lg:gap-16 items-end mb-10 sm:mb-14 ${className}`}>
    <div>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="font-display text-[2.6rem] sm:text-6xl lg:text-[4.25rem] text-stone-900 leading-[1]">{title}</h2>
    </div>
    {(aside || children) && (
      <div className="lg:pb-2">
        {aside && <p className="text-[17px] sm:text-lg text-stone-600 leading-relaxed max-w-md">{aside}</p>}
        {children}
      </div>
    )}
  </motion.div>
);

/* --------------------------------------------------------------- Trust strip */

// Sits right under the hero, in the place the reference uses for client logos.
// These are Voallen's own commitments, not partner logos.
const trustItems = [
  { icon: ShieldCheck, label: "One consistent companion" },
  { icon: Camera, label: "A personal update after every visit" },
  { icon: HeartHandshake, label: "Nonmedical, for adults 21+" },
  { icon: Home, label: "Homes and care communities" },
  { icon: MapPin, label: "Bensalem & Bucks County" },
];

export const TrustStrip = () => (
  <section className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-8 sm:pt-10" data-testid="trust-strip">
    <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-12 pb-8 sm:pb-10 border-b border-stone-200">
      <p className="text-[14px] leading-snug text-stone-500 lg:max-w-[170px] shrink-0">
        What every family can count on, from the first visit
      </p>
      <ul className="flex flex-wrap gap-x-7 gap-y-4 lg:justify-between flex-1">
        {trustItems.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-2.5 text-[15px] font-medium text-stone-500">
            <Icon className="w-5 h-5 text-olive" strokeWidth={1.7} />
            {label}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* ------------------------------------------------------------------- About */

export const AboutSplit = () => (
  <section className="py-16 sm:py-24" data-testid="about-split">
    <div className="grid lg:grid-cols-[1fr_0.85fr] gap-10 lg:gap-20 items-center">
      <motion.div {...reveal} className="order-2 lg:order-1">
        <p className="eyebrow mb-4">About Voallen</p>
        <h2 className="font-display text-[2.75rem] sm:text-6xl lg:text-[4.75rem] text-stone-900 leading-[0.98] mb-6">
          Companion.
          <br />
          Listener.
          <br />
          Familiar face.
        </h2>
        <p className="text-xl sm:text-2xl text-stone-800 leading-snug mb-5 max-w-lg">
          Warm company for adults of all ages and abilities, with proof for the family.
        </p>
        <p className="text-[17px] text-stone-500 leading-relaxed mb-4 max-w-lg">
          Voallen offers nonmedical companionship visits throughout Bensalem, Bucks County, and surrounding areas: at home, in assisted living, or in a nursing home.
          The same friendly companion comes back each time, so visits feel like time with a friend, not a service.
        </p>
        <p className="text-[17px] text-stone-500 leading-relaxed mb-8 max-w-lg">
          After every visit, authorized family members receive a personal update, so you always know how your loved one is
          doing, wherever you are.
        </p>
        <PillLink to="/about" tone="ink">Read more</PillLink>
      </motion.div>
      <motion.div {...reveal} className="order-1 lg:order-2">
        <div className="relative rounded-[28px] overflow-hidden aspect-[4/5] lg:aspect-[3/4] max-h-[720px] bg-stone-200">
          <img
            src="/voallen/window.jpg"
            alt="An older woman holding hands with a companion while looking out a window."
            className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
            loading="lazy"
          />
        </div>
      </motion.div>
    </div>
  </section>
);

/* ------------------------------------------------------------ Approach bento */

const ImageTile = ({ src, alt, title, body, className = "", position = "center" }) => (
  <motion.div {...reveal} className={`relative rounded-[24px] overflow-hidden min-h-[300px] bg-[#1c2617] ${className}`}>
    <img src={src} alt={alt} className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: position }} loading="lazy" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#141c10]/90 via-[#141c10]/25 to-transparent" aria-hidden="true" />
    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
      <span className="block w-full h-px bg-[#a3c255] mb-4" aria-hidden="true" />
      <h3 className="text-2xl sm:text-[28px] font-semibold !text-white mb-1.5">{title}</h3>
      <p className="text-[14px] sm:text-[15px] !text-white/75 max-w-md">{body}</p>
    </div>
  </motion.div>
);

export const ApproachBento = () => (
  <section className="py-16 sm:py-24" data-testid="approach-bento">
    <SectionHead
      eyebrow="Gentle. Reliable. Built on trust."
      title="How we approach every visit"
      aside="We plan each visit around the person: their routine, their stories and what makes them smile, so company feels natural from the first hello."
    />
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 sm:gap-5">
      <ImageTile
        src="/voallen/breakfast.jpg"
        alt="A young companion sharing breakfast with an older woman at her kitchen table."
        title="Matched with care"
        body="Matched on personality, interests and, where possible, shared language and culture."
        position="center 40%"
        className="md:col-span-3 md:min-h-[400px]"
      />
      <motion.div {...reveal} className="md:col-span-2 bg-lime rounded-[24px] p-6 sm:p-8 flex flex-col justify-end min-h-[260px] md:min-h-[400px]">
        <span className="block w-full h-px bg-[#14170f]/40 mb-4" aria-hidden="true" />
        <h3 className="text-2xl sm:text-[28px] font-semibold mb-1.5">Company that feels familiar</h3>
        <p className="text-[15px]">The same friendly face visit after visit, so trust can grow.</p>
      </motion.div>
      <motion.div {...reveal} className="md:col-span-2 op-card p-6 sm:p-8 flex flex-col justify-end min-h-[260px] md:min-h-[400px] order-last md:order-none">
        <span className="block w-12 h-[3px] rounded-full bg-[var(--olive)] mb-4" aria-hidden="true" />
        <h3 className="text-2xl sm:text-[28px] font-semibold text-stone-900 mb-1.5">Proof after every visit</h3>
        <p className="text-[15px] text-stone-500">A personal update reaches authorized family members when the visit ends.</p>
      </motion.div>
      <ImageTile
        src="/voallen/photo-album.jpg"
        alt="A companion and an older woman looking through a photo album on a sofa."
        title="Consistent, every time"
        body="Clear visit times, gentle routines and one message to change anything."
        position="center 55%"
        className="md:col-span-3 md:min-h-[400px]"
      />
    </div>
  </section>
);

/* --------------------------------------------------------- Behind the visits */

const moments = [
  { src: "/voallen/groceries.jpg", alt: "A young man handing an older woman a grocery bag, both smiling.", caption: "Outings, together", position: "center 25%" },
  { src: "/voallen/celebration-gathering.jpg", alt: "Friends and family laughing together at an outdoor gathering.", caption: "Birthdays and special days", position: "center" },
  { src: "/voallen/stairs.jpg", alt: "A companion helping an older man carry groceries up the stairs.", caption: "A friendly presence", position: "center 30%" },
];

export const BehindTheVisits = () => (
  <section className="py-16 sm:py-24" data-testid="behind-the-visits">
    <SectionHead
      eyebrow="Behind the visits"
      title={<>Small moments that make a week better</>}
      aside="Ordinary on purpose: cards, a story told twice, or company at the salon for clients who get around on their own. Voallen never drives or gives hands-on help."
    >
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <PillLink href={CONTACT_PHONE_HREF}>Get in touch</PillLink>
        <Link to="/stories" className="op-link text-[15px] font-medium">See visit stories</Link>
      </div>
    </SectionHead>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
      {moments.map((m, i) => (
        <motion.figure {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }} key={m.src}>
          <div className="relative rounded-[24px] overflow-hidden aspect-[4/5] bg-stone-200">
            {/* stairs.jpg carries a small watermark at the bottom right, so crop it out */}
            <img
              src={m.src}
              alt={m.alt}
              className={`absolute inset-0 w-full h-full object-cover ${m.src.includes("stairs") ? "scale-[1.12] origin-top-left" : ""}`}
              style={{ objectPosition: m.position }}
              loading="lazy"
            />
          </div>
          <figcaption className="mt-3 text-[15px] text-stone-600">{m.caption}</figcaption>
        </motion.figure>
      ))}
    </div>
  </section>
);

/* ---------------------------------------------------------------- Packages */

// PLACEHOLDER pricing: Voallen hasn't published rates yet. Set `price` on a
// plan (for example "$120") and `per` (for example "/ month") to show a real
// price; while price is null the card shows the visit rhythm instead.
const plans = [
  {
    name: "Occasional",
    rhythm: "1",
    unit: "visit a month",
    price: null,
    per: null,
    blurb: "For birthdays, special days or a regular check-in.",
    features: ["One companion, matched to them", "A personal update after every visit", "Easy to reschedule"],
  },
  {
    name: "Weekly",
    rhythm: "1",
    unit: "visit a week",
    price: null,
    per: null,
    featured: true,
    badge: "Most chosen",
    blurb: "The rhythm most families start with.",
    features: ["The same companion each week", "A personal update after every visit", "Activities planned around them", "Video calls with family"],
  },
  {
    name: "Several a week",
    rhythm: "2+",
    unit: "visits a week",
    price: null,
    per: null,
    blurb: "For more company, or extra support through a hard season.",
    features: ["One consistent companion", "A personal update after every visit", "Hospice companionship available"],
  },
];

export const PackagesSection = () => (
  <section className="py-16 sm:py-24" data-testid="packages">
    <motion.div {...reveal} className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
      <p className="eyebrow mb-3">Visit plans</p>
      <h2 className="font-display text-[2.6rem] sm:text-6xl lg:text-[4.25rem] text-stone-900 leading-[1] mb-4">
        Simple plans for every family
      </h2>
      <p className="text-[17px] text-stone-500">Start small and change the rhythm anytime. Exact pricing comes with your free consultation.</p>
    </motion.div>
    <div className="grid md:grid-cols-3 gap-4 sm:gap-5 max-w-[1180px] mx-auto">
      {plans.map((p) => (
        <motion.div
          {...reveal}
          key={p.name}
          className={`rounded-[28px] p-2 flex flex-col ${p.featured ? "bg-ink" : "bg-sand"}`}
          data-testid="plan-card"
        >
          <div className={`rounded-[22px] p-6 sm:p-7 ${p.featured ? "bg-[#26321f]" : "bg-[#fbfaf6] dark:bg-[#20241b]"}`}>
            <div className="flex items-center justify-between mb-5">
              <span className={`text-[15px] font-semibold ${p.featured ? "text-white" : "text-stone-900"}`}>{p.name}</span>
              {p.badge && (
                <span className="rounded-full bg-[#a3c255] px-3 py-1 text-[12px] font-semibold text-[#14170f]">{p.badge}</span>
              )}
            </div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className={`font-display text-6xl leading-none ${p.featured ? "text-white" : "text-stone-900"}`}>
                {p.price ?? p.rhythm}
              </span>
              <span className={`text-[14px] ${p.featured ? "text-white/60" : "text-stone-500"}`}>{p.price ? p.per : p.unit}</span>
            </div>
            <p className={`text-[15px] ${p.featured ? "!text-white/70" : "text-stone-500"}`}>{p.blurb}</p>
          </div>
          <ul className="px-6 sm:px-7 pt-6 pb-4 space-y-3 flex-1">
            {p.features.map((f) => (
              <li key={f} className={`flex items-start gap-2.5 text-[15px] ${p.featured ? "text-white/85" : "text-stone-700"}`}>
                <Check className={`w-4 h-4 mt-1 shrink-0 ${p.featured ? "text-[#a3c255]" : "text-olive"}`} strokeWidth={2.6} />
                {f}
              </li>
            ))}
          </ul>
          <div className="p-3 pt-2">
            <a
              href={CONTACT_PHONE_HREF}
              className={`group w-full inline-flex items-center justify-between rounded-full pl-5 pr-1.5 py-1.5 text-[15px] ${
                p.featured ? "bg-[#ffffff] !text-[#14170f] font-medium hover:bg-[#f0ede4] transition-colors" : "btn-primary"
              }`}
            >
              Get in touch
              <span className="pill-arrow" style={p.featured ? { backgroundColor: "#5e7d1f", color: "#ffffff" } : undefined}>
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </motion.div>
      ))}
    </div>
    <p className="text-center text-[13px] text-stone-400 mt-6 flex items-center justify-center gap-1.5">
      <Clock className="w-3.5 h-3.5" /> Visits have a two-hour minimum.
    </p>
  </section>
);

/* ------------------------------------------------------------------ Values */

const values = [
  { title: "Warmth comes first", body: "Every match starts with personality and shared interests, like time with a friend." },
  { title: "Proof, not promises", body: "A personal update after every visit. Photos only with a family's written permission." },
  { title: "Trust families can verify", body: "Founder-led by a licensed administrator. Families meet their companion first." },
  { title: "Local to Bucks County", body: "Rooted in Bensalem, serving families across Bucks County and nearby." },
];

export const ValuesSection = () => (
  <section className="px-2.5 sm:px-3 py-10 sm:py-16" data-testid="values-section">
    <div className="relative isolate overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[#1c2617] min-h-[640px] sm:min-h-[720px] flex flex-col on-photo">
      <img
        src="/voallen/hero.jpg"
        alt="A companion and an older woman laughing together over coffee at sunset."
        className="absolute inset-0 -z-10 w-full h-full object-cover object-[center_40%]"
        loading="lazy"
      />
      <div className="absolute inset-0 -z-10 bg-[#1f3a1c]/35 mix-blend-multiply" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#141c10]/90 via-[#141c10]/20 to-[#141c10]/50" aria-hidden="true" />

      <div className="max-w-[1360px] w-full mx-auto px-5 sm:px-10 pt-12 sm:pt-16 grid lg:grid-cols-2 gap-6 lg:gap-16">
        <motion.div {...reveal}>
          <p className="eyebrow mb-3">What guides us</p>
          <h2 className="font-display text-[2.75rem] sm:text-6xl lg:text-[4.75rem] !text-white leading-[0.98]">What we stand for</h2>
        </motion.div>
        <motion.p {...reveal} className="text-lg sm:text-xl !text-white/85 leading-relaxed lg:pt-10 max-w-lg lg:justify-self-end">
          Four commitments sit behind every visit, every match and every note we send home.
        </motion.p>
      </div>

      <div className="mt-auto max-w-[1360px] w-full mx-auto px-3 sm:px-6 pb-3 sm:pb-6 pt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {values.map((v) => (
            <motion.div {...reveal} key={v.title} className="glass-card rounded-[20px] p-5 sm:p-6">
              <h3 className="text-lg font-semibold mb-2">{v.title}</h3>
              <p className="text-[14px] leading-relaxed">{v.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
