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

// Sections of the "Work with us" page for caregivers looking for work (/caregivers).
// Layout follows a caregiver-jobs page (hero, ways to help, why join, steps, safety, FAQ, closing call to action),
// built in the same stone style and rounded cards as the rest of Voallen.

// There is no caregiver account type yet, so applying goes to our inbox.
export const CAREGIVER_APPLY_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Caregiver application")}&body=${encodeURIComponent(
  "Hi Voallen,\n\nI'd like to apply to be a caregiver.\n\nName:\nPhone:\nNeighborhood / zip code:\nExperience:\nDays and hours I can work:\n"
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
        <p className="eyebrow mb-3">For caregivers</p>
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.98] mb-4 text-stone-900">
          Find caregiving work you'll love
        </h1>
        <p className="text-lg leading-relaxed mb-8 text-stone-600">
          Spend your days brightening someone's. Create your own profile and get booked by Philadelphia families who need a friendly face.
        </p>
        <a
          href={CAREGIVER_APPLY_HREF}
          className="btn-primary block w-full text-center px-8 py-4 rounded-full text-lg mb-3"
          data-testid="caregiver-hero-apply"
        >
          Apply now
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
  "Birthday & Special Occasion Visits",
  "Friendly Companionship Visits",
  "Hospice Companionship Visits",
  "Reading, Games & Social Engagement",
  "Family Video Call Assistance",
  "Visit Updates for Families",
];

// Each visit type opens an application email that names it.
const applyFor = (label) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Caregiver application: ${label}`)}`;

export const CaregiverWaysToHelp = () => (
  <section className="py-16 sm:py-24" data-testid="caregiver-ways">
    <SectionHeading
      title="So many ways to make a difference"
      intro="Pick the kinds of visits you enjoy most. Many caregivers mix a few of them each week."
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
  { icon: MapPin, title: "Work close to home", body: "Visits are matched to the neighborhoods you choose, so you spend less time traveling." },
  { icon: CalendarClock, title: "Hours that fit your life", body: "Full time, part time or a few visits a week. You tell us when you're free." },
  { icon: HeartHandshake, title: "Work that matters", body: "Be the friendly face a senior looks forward to, and give families real peace of mind." },
  { icon: TrendingUp, title: "Grow your career", body: "Build reviews from families and take on more visits as you go." },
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
        <SectionHeading title="Why caregivers choose Voallen" />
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
  { title: "Tell us about you", body: "Share your experience, the visits you'd like to do, and the days and neighborhoods that work for you." },
  { title: "Complete a background check", body: "Every caregiver is screened before meeting a family. We'll walk you through it." },
  { title: "Go live and meet families", body: "Once approved, your profile appears on Voallen. Families reach out, and you choose the visits that fit." },
  { title: "Start your first visits", body: "Get your schedule, meet the seniors you'll visit and get paid for every visit." },
];

export const CaregiverSteps = () => (
  <section className="py-16 sm:py-24" data-testid="caregiver-steps">
    <div className="rounded-[20px] bg-mist p-6 sm:p-12 lg:p-16 grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-center">
      <div>
        <SectionHeading title="Getting started is simple" />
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
        <PrimaryButton href={CAREGIVER_APPLY_HREF} className="mt-10">Apply now</PrimaryButton>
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
  { icon: BadgeCheck, title: "Non-medical work only", body: "Visits are about company and everyday help. You never have to give medication or medical care." },
  { icon: ShieldCheck, title: "Screened community", body: "Every caregiver is screened and families have accounts with us, so every visit starts on a foundation of trust." },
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
    a: "Nonmedical companionship visits: conversation, reading, games, short walks, birthday visits, help with family video calls and keeping families updated.",
  },
  {
    q: "Do I need medical training?",
    a: "No. Companionship visits are nonmedical. Kindness, reliability and good communication matter most. Experience with seniors is a plus.",
  },
  {
    q: "Where are the jobs?",
    a: "Right now we're matching caregivers in Philadelphia and the surrounding area, in private homes, assisted living and nursing homes.",
  },
  {
    q: "Is there a background check?",
    a: "Yes. Every caregiver completes a background check before visiting a family. We'll explain each step when you apply.",
  },
  {
    q: "How do I apply?",
    a: (
      <>
        Email us at{" "}
        <a href={CAREGIVER_APPLY_HREF} className="font-semibold text-stone-800 underline underline-offset-2">{CONTACT_EMAIL}</a>{" "}
        or call{" "}
        <a href={CONTACT_PHONE_HREF} className="font-semibold text-stone-800 underline underline-offset-2">{CONTACT_PHONE}</a>.
        Tell us a little about yourself and when you can work, and we'll be in touch.
      </>
    ),
  },
];

export const CaregiverFAQ = () => {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-16 sm:py-24" data-testid="caregiver-faq">
      <div className="max-w-4xl">
        <SectionHeading title="Questions from caregivers" />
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
      <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.98] mb-5 text-stone-900">Ready to start caring?</h2>
      <p className="text-lg sm:text-xl mb-8 max-w-2xl mx-auto text-stone-600">
        Join Voallen and bring a little more company to seniors near you.
      </p>
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-10 text-stone-800">
        {["Flexible hours", "Visits near home", "Your own profile"].map((t) => (
          <li key={t} className="flex items-center gap-2 text-base"><Check className="w-5 h-5 text-[var(--olive)]" strokeWidth={2.5} /> {t}</li>
        ))}
      </ul>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a
          href={CAREGIVER_APPLY_HREF}
          className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-lg"
        >
          <Mail className="w-5 h-5" /> Apply by email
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
