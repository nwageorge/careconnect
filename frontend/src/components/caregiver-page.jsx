import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ChevronDown,
  Phone,
  Mail,
  ShieldCheck,
  CalendarClock,
  MapPin,
  HeartHandshake,
  TrendingUp,
  BadgeCheck,
  Headphones,
  ArrowRight,
} from "lucide-react";
import { CONTACT_PHONE, CONTACT_PHONE_HREF, CONTACT_EMAIL } from "@/components/voallen-sections";

// Sections of the "Become a companion" page (/caregivers).
// Layout follows a caregiver-jobs page (hero, ways to help, why join, steps, safety, FAQ, closing call to action),
// built in the same stone style and rounded cards as the rest of Voallen.

// There is no caregiver account type yet, so applying goes to our inbox.
export const CAREGIVER_APPLY_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Introducing myself as a future Voallen companion")}&body=${encodeURIComponent(
  "Hi Vanessa,\n\nI'd like to introduce myself for future companion openings.\n\nName:\nPhone:\nTown / zip code:\nLanguages I speak:\nExperience with seniors or adults with disabilities:\n"
)}`;

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { type: "spring", stiffness: 100, damping: 20 },
};

const SectionHeading = ({ eyebrow, title, intro, center = false }) => (
  <motion.div {...reveal} className={`max-w-3xl mb-10 sm:mb-14 ${center ? "mx-auto text-center" : ""}`}>
    {eyebrow && <p className="text-sm font-semibold tracking-wide uppercase text-stone-500 mb-3">{eyebrow}</p>}
    <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl text-stone-900 leading-[0.98] mb-4">{title}</h2>
    {intro && <p className="text-lg sm:text-xl text-stone-500 leading-relaxed">{intro}</p>}
  </motion.div>
);

const PrimaryButton = ({ href, children, className = "" }) => (
  <a
    href={href}
    className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full btn-primary text-lg ${className}`}
    data-testid="caregiver-apply"
  >
    {children}
  </a>
);

const SecondaryButton = ({ href, children, className = "" }) => (
  <a
    href={href}
    className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full btn-outline text-lg font-semibold ${className}`}
  >
    {children}
  </a>
);

/* ------------------------------------------------------------------ Hero */

export const CaregiverHero = () => (
  <section className="pt-24 sm:pt-28" data-testid="caregiver-hero">
    <div className="relative rounded-[20px] overflow-hidden bg-stone-100 min-h-[560px] lg:min-h-[600px] flex items-end lg:items-center">
      <img
        src="/voallen/stairs.jpg"
        alt="A young man walking an older woman up the stairs, carrying her groceries."
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: "center 30%" }}
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative m-4 sm:m-8 lg:m-12 w-full sm:max-w-md op-card bg-white/80 dark:bg-[#1c1a2e]/80 shadow-2xl p-7 sm:p-10"
      >
        <p className="eyebrow mb-3">For companions</p>
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.98] mb-4 text-stone-900">
          Want to be one of our companions?
        </h1>
        <p className="text-lg leading-relaxed mb-8 text-stone-600">
          Voallen has no openings at the moment. Kind, patient people in Bucks County who love good conversation are welcome to introduce themselves for future openings. Every companion is personally interviewed and selected by the founder.
        </p>
        <a
          href={CAREGIVER_APPLY_HREF}
          className="btn-primary block w-full text-center px-8 py-4 rounded-full text-lg mb-3"
          data-testid="caregiver-hero-apply"
        >
          Introduce Yourself
        </a>
        <a
          href={CONTACT_PHONE_HREF}
          className="flex items-center justify-center gap-2 w-full px-8 py-4 rounded-2xl font-semibold border transition-colors hover:opacity-80"
          style={{ borderColor: "#e7e5e4", color: "#292524" }}
        >
          <Phone className="w-5 h-5" /> Call {CONTACT_PHONE}
        </a>
      </motion.div>
    </div>
  </section>
);

/* ------------------------------------------------------- Ways to help */

const waysToHelp = [
  "Friendly Companionship Visits",
  "Hospice Companionship Visits",
  "Hospital Sitter Companionship",
  "Reading, Games & Social Engagement",
  "Family Video Call Assistance",
  "Birthday & Special Occasion Visits",
  "Respite for Family Caregivers",
  "Visit Updates to Authorized Family",
];

// Each visit type opens an application email that names it.
const applyFor = (label) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Introducing myself as a future companion: ${label}`)}`;

export const CaregiverWaysToHelp = () => (
  <section className="py-16 sm:py-24" data-testid="caregiver-ways">
    <SectionHeading
      title="The visits our companions make"
      intro="Nonmedical companionship for adults of all ages and abilities, one person at a time."
    />
    {/* Words only: a numbered, ruled list in two columns. Each row starts an application. */}
    <ul className="grid md:grid-cols-2 md:gap-x-12 border-b border-stone-200">
      {waysToHelp.map((label, i) => (
        <li key={label} className="border-t border-stone-200">
          <a
            href={applyFor(label)}
            className="group grid grid-cols-[2.25rem_1fr_auto] sm:grid-cols-[3rem_1fr_auto] items-center gap-3 py-4 sm:py-5"
          >
            <span className="font-serif-accent text-[17px] sm:text-[19px] text-stone-400 group-hover:text-olive transition-colors">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="font-display !font-semibold text-[1.3rem] sm:text-[1.6rem] leading-[1.1] !tracking-[-0.025em] text-stone-900 group-hover:text-olive transition-colors">
              {label}
            </span>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-stone-300 text-stone-500 group-hover:border-[var(--olive)] group-hover:text-olive transition-colors" aria-hidden="true">
              <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  </section>
);

/* ------------------------------------------------------- Why join */

const reasons = [
  { icon: MapPin, title: "Local to Bucks County", body: "Voallen is rooted in Bensalem and serves families throughout Bucks County and surrounding areas." },
  { icon: CalendarClock, title: "Proof, not promises", body: "After every visit, the family receives a personal update. Photos are shared only with written permission." },
  { icon: HeartHandshake, title: "Warmth comes first", body: "Every match begins with personality and shared interests, so visits feel like time with a friend." },
  { icon: TrendingUp, title: "Trust families can verify", body: "Led by a licensed administrator, Voallen personally selects, trains, and supervises every companion." },
];

export const CaregiverReasons = () => (
  <section className="py-16 sm:py-24" data-testid="caregiver-reasons">
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <motion.div {...reveal} className="rounded-[20px] overflow-hidden bg-stone-100 aspect-[4/5] max-h-[600px] shadow-lg">
        <img
          src="/voallen/breakfast.jpg"
          alt="An older woman and a younger woman sharing breakfast at the kitchen table."
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </motion.div>
      <div>
        <SectionHeading title="Why companions choose Voallen" />
        <ul className="grid sm:grid-cols-2 gap-8">
          {reasons.map(({ icon: Icon, title, body }) => (
            <motion.li {...reveal} key={title}>
              <span className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-stone-700" />
              </span>
              <h3 className="text-xl font-semibold text-stone-800 mb-1">{title}</h3>
              <p className="text-lg text-stone-600 leading-relaxed">{body}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------- Getting started */

const startSteps = [
  { title: "Introduce yourself", body: "Share your experience, the languages you speak, and the areas you can reach. There are no openings right now, so this is for future openings." },
  { title: "Meet the founder", body: "When an opening comes up, every companion is personally interviewed and selected by the founder." },
  { title: "Training and matching", body: "Companions are trained by the founder and matched with a client as their one consistent companion." },
  { title: "Start your first visits", body: "Families meet their companion before the first visit, and every visit ends with a personal update for the family." },
];

export const CaregiverSteps = () => (
  <section className="py-16 sm:py-24" data-testid="caregiver-steps">
    <div className="rounded-[20px] bg-mist p-6 sm:p-12 lg:p-16 grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-center">
      <div>
        <SectionHeading title="How companions join Voallen" />
        <ol className="space-y-7">
          {startSteps.map((s, i) => (
            <motion.li {...reveal} key={s.title} className="flex gap-5">
              <span className="btn-primary rounded-full shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-lg">
                {i + 1}
              </span>
              <div>
                <h3 className="text-xl font-semibold text-stone-800 mb-1">{s.title}</h3>
                <p className="text-lg text-stone-600 leading-relaxed">{s.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
        <PrimaryButton href={CAREGIVER_APPLY_HREF} className="mt-10">Introduce Yourself</PrimaryButton>
      </div>
      <motion.div {...reveal} className="hidden lg:block w-[380px] rounded-[20px] overflow-hidden shadow-lg aspect-[4/5]">
        <img
          src="/voallen/groceries.jpg"
          alt="A young man and an older woman smiling at each other as he hands her a grocery bag."
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </motion.div>
    </div>
  </section>
);

/* ------------------------------------------------------- Safety */

const safety = [
  { icon: BadgeCheck, title: "Nonmedical companionship only", body: "Companions never give medication, help with bathing or dressing, or provide nursing care." },
  { icon: ShieldCheck, title: "Supervised by the founder", body: "Every companion is personally selected and supervised by a Personal Care Home Administrator and Assisted Living Administrator." },
  { icon: Headphones, title: "Real people to help", body: `Questions or concerns? Call ${CONTACT_PHONE} or email us and a person will help.` },
];

export const CaregiverSafety = () => (
  <section className="py-16 sm:py-24" data-testid="caregiver-safety">
    <SectionHeading center title="Safety and support, every visit" intro="Caring for others is easier when someone has your back." />
    <div className="grid md:grid-cols-3 gap-5">
      {safety.map(({ icon: Icon, title, body }) => (
        <motion.div {...reveal} key={title} className="rounded-[20px] border border-stone-200 bg-stone-50 p-7 sm:p-8">
          <Icon className="w-8 h-8 text-stone-700 mb-5" />
          <h3 className="text-xl font-semibold text-stone-800 mb-2">{title}</h3>
          <p className="text-lg text-stone-600 leading-relaxed">{body}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

/* -------------------------------------------------------------- FAQ */

const caregiverFaqs = [
  {
    q: "What kind of work will I do?",
    a: "Nonmedical companionship for adults of all ages and abilities: conversation, games, video calls, and outings with clients who get around on their own. No driving or hands-on help.",
  },
  {
    q: "Do I need medical training?",
    a: "No. Companionship visits are nonmedical. Kindness, reliability and good communication matter most. Experience with seniors or adults living with disabilities is a plus.",
  },
  {
    q: "Where are visits?",
    a: "Where clients live in Bensalem, Bucks County, and surrounding areas: at home, in nursing homes, and in assisted living, plus hospital sitter companionship.",
  },
  {
    q: "Are there openings right now?",
    a: "Not at the moment. Voallen adds companions slowly and carefully, but you are welcome to introduce yourself for future openings.",
  },
  {
    q: "How do I introduce myself?",
    a: (
      <>
        Email us at{" "}
        <a href={CAREGIVER_APPLY_HREF} className="font-semibold text-stone-800 underline underline-offset-2">{CONTACT_EMAIL}</a>{" "}
        or call{" "}
        <a href={CONTACT_PHONE_HREF} className="font-semibold text-stone-800 underline underline-offset-2">{CONTACT_PHONE}</a>.
        Tell us a little about yourself, and we'll be in touch when an opening comes up.
      </>
    ),
  },
];

export const CaregiverFAQ = () => {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-16 sm:py-24" data-testid="caregiver-faq">
      <div className="max-w-4xl">
        <SectionHeading title="Questions from future companions" />
        <div className="border-t border-stone-200">
          {caregiverFaqs.map((item, i) => {
            const isOpen = i === open;
            return (
              <div key={item.q} className="border-b border-stone-200">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center gap-4 py-6 text-left"
                >
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }} className="shrink-0">
                    <ChevronDown className="w-5 h-5 text-stone-600" />
                  </motion.span>
                  <span className="text-lg sm:text-xl font-semibold text-stone-800">{item.q}</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="pl-9 pb-6 text-lg text-stone-600 leading-relaxed">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------- Closing CTA */

export const CaregiverCTA = () => (
  <section className="pb-20 sm:pb-28" data-testid="caregiver-cta">
    <motion.div {...reveal} className="rounded-[20px] bg-mist px-6 py-14 sm:px-12 sm:py-20 text-center">
      <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.98] mb-5 text-stone-900">Want to be one of our companions?</h2>
      <p className="text-lg sm:text-xl mb-8 max-w-2xl mx-auto text-stone-600">
        Every companion is personally interviewed and selected by the founder.
      </p>
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-10 text-stone-800">
        {["Founder led", "One consistent companion", "Bucks County"].map((t) => (
          <li key={t} className="flex items-center gap-2 text-base"><Check className="w-5 h-5 text-[var(--olive)]" strokeWidth={2.5} /> {t}</li>
        ))}
      </ul>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a
          href={CAREGIVER_APPLY_HREF}
          className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-lg"
        >
          <Mail className="w-5 h-5" /> Introduce Yourself
        </a>
        <a
          href={CONTACT_PHONE_HREF}
          className="btn-outline inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-lg font-semibold"
        >
          <Phone className="w-5 h-5" /> Call {CONTACT_PHONE}
        </a>
      </div>
      <p className="mt-8 text-sm text-stone-600">
        Looking for care instead? <Link to="/visits" className="underline underline-offset-2">Ask about a visit</Link>
      </p>
    </motion.div>
  </section>
);
