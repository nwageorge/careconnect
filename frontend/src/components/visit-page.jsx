import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown, Phone, Mail, ShieldCheck } from "lucide-react";
import { CONTACT_PHONE, CONTACT_PHONE_HREF, CONTACT_EMAIL } from "@/components/voallen-sections";

// Sections of the "Ask about a visit" page (/visits). The companion carousel between them
// lives in App.js because it reuses the app's AgencyCarousel and live data.

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { type: "spring", stiffness: 100, damping: 20 },
};

/* ------------------------------------------------------------------ Hero */

export const VisitHero = () => (
  <section className="pt-24 sm:pt-28" data-testid="visit-hero">
    <div className="relative rounded-[20px] overflow-hidden bg-stone-100 min-h-[560px] lg:min-h-[600px] flex items-end lg:items-center lg:justify-end">
      <img
        src="/voallen/photo-album.jpg"
        alt="An older woman and a companion looking through a photo album by the window."
        className="absolute inset-0 w-full h-full object-cover"
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative m-4 sm:m-8 lg:m-12 w-full sm:max-w-md bg-white rounded-[20px] shadow-2xl p-7 sm:p-10"
      >
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.98] text-stone-800 leading-tight mb-4">
          Every day is brighter with good company
        </h1>
        <p className="text-lg text-stone-600 leading-relaxed mb-8">
          Nonmedical companionship for adults of all ages and abilities, seniors and adults living with disabilities, at home,
          in nursing homes, or in assisted living throughout Bensalem, Bucks County, and surrounding areas. One consistent companion and a personal update after every visit.
        </p>
        <Link
          to="/contact"
          className="btn-primary rounded-full block w-full text-center px-8 py-4 text-lg mb-3"
          data-testid="visit-hero-cta"
        >
          Book a Free Consultation
        </Link>
        <a
          href={CONTACT_PHONE_HREF}
          className="btn-outline rounded-full flex items-center justify-center gap-2 w-full px-8 py-4 text-stone-800 font-semibold"
        >
          <Phone className="w-5 h-5" /> Call {CONTACT_PHONE}
        </a>
      </motion.div>
    </div>
    <div className="mt-4 rounded-2xl bg-stone-50 border border-stone-100 px-6 py-5 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center">
      <ShieldCheck className="w-5 h-5 text-stone-700 shrink-0" />
      <p className="text-stone-700">
        Founder led by Vanessa Oriaifo. Every client is matched with one consistent companion.{" "}
        <Link to="/faq" className="font-semibold underline underline-offset-2 hover:text-stone-900">
          How it works
        </Link>
      </p>
    </div>
  </section>
);

/* ------------------------------------------- Home away from home benefits */

const benefits = [
  {
    title: "Visits where they already live",
    body: "Voallen visits loved ones at home, in a nursing home, or in an assisted living community, plus hospital sitting when a loved one is in the hospital.",
  },
  {
    title: "Companions families can trust",
    body: "Voallen is led by founder Vanessa Oriaifo, a licensed Personal Care Home Administrator and Assisted Living Administrator. Every companion is personally selected, trained, and supervised by the founder, each client has one consistent companion, and families meet their companion before the first visit.",
  },
  {
    title: "Updates for the family",
    body: "After every visit, authorized family members receive a personal update. Voallen helps with family video calls, and photos are shared only with written permission.",
  },
];

export const VisitBenefits = () => (
  <section className="py-16 sm:py-24" data-testid="visit-benefits">
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <motion.div {...reveal} className="rounded-[20px] overflow-hidden bg-stone-100 aspect-[4/5] max-h-[600px] shadow-lg">
        <img
          src="/voallen/window.jpg"
          alt="An older woman holding hands with a companion while looking out a window."
          className="w-full h-full object-cover"
          style={{ objectPosition: "center 35%" }}
          loading="lazy"
        />
      </motion.div>
      <motion.div {...reveal}>
        <h2 className="font-display text-5xl sm:text-6xl lg:text-[5.25rem] text-stone-900 leading-[0.98] mb-10">
          A familiar face, close to home
        </h2>
        <ul className="space-y-8">
          {benefits.map((b) => (
            <li key={b.title} className="flex gap-5">
              <span className="mt-1 w-9 h-9 shrink-0 rounded-full bg-stone-800 flex items-center justify-center">
                <Check className="w-5 h-5 text-white" strokeWidth={3} />
              </span>
              <div>
                <h3 className="text-xl font-semibold text-stone-800 mb-1">{b.title}</h3>
                <p className="text-lg text-stone-600 leading-relaxed">{b.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  </section>
);

/* --------------------------------------------------------- Stat banner */

// The count of companions is not shown: every family is matched with one
// consistent companion rather than choosing from a list.
export const VisitStatBanner = () => (
  <section className="py-8" data-testid="visit-stat-banner">
    <div className="rounded-[20px] bg-stone-100 overflow-hidden flex flex-col sm:flex-row items-center">
      <img
        src="/voallen/groceries.jpg"
        alt=""
        className="w-full sm:w-56 h-48 sm:h-44 object-cover"
        style={{ objectPosition: "center 20%" }}
        loading="lazy"
      />
      <p className="px-8 py-8 text-xl sm:text-2xl text-stone-800 text-center sm:text-left leading-snug">
        Every loved one is matched with <span className="font-semibold bg-white rounded-lg px-2">one consistent companion</span>{" "}
        throughout Bensalem, Bucks County, and surrounding areas.
      </p>
    </div>
  </section>
);

/* -------------------------------------------------------------- FAQ */

const visitFaqs = [
  {
    q: "What happens during a companionship visit?",
    a: ["A visit is unhurried time together: friendly conversation, reading, games, joining activities and events where a loved one lives, help with family video calls, and birthday or special occasion visits. Voallen also offers hospital sitter companionship, respite for family caregivers, and accompanied outings for clients who move about independently. Every visit is with the same consistent companion and ends with a personal update to the family."],
  },
  {
    q: "Where do visits take place?",
    a: ["Visits take place where a loved one lives: at home, in a nursing home, or in an assisted living community in Bensalem, Bucks County, and surrounding areas. Voallen also provides hospital sitter companionship for loved ones in the hospital."],
  },
  {
    q: "Is this medical care?",
    a: ["No. Voallen provides nonmedical companionship only, with no medication, personal care, or nursing care. Clients who move about independently can be accompanied on outings, but Voallen does not drive clients or give hands-on help. If a concern arises, staff are alerted, emergency services are called when necessary, and the family is notified."],
  },
  {
    q: "Can family members get updates after a visit?",
    a: ["Yes. After every visit, authorized family members receive a personal update. Updates are shared only with the people the family authorizes, and photos are shared only with written permission."],
  },
  {
    q: "How does Voallen match a companion?",
    a: ["There is no roster to browse. Voallen personally matches each client with one consistent companion based on personality, interests, and, wherever possible, shared language and culture. Families meet their companion before the first visit, and that same companion keeps coming back."],
  },
  {
    q: "Can I book a visit for a birthday or special occasion?",
    a: ["Yes. Birthday and special occasion visits are one of Voallen's services, so your loved one has someone to share the moment with."],
  },
  {
    q: "How do I get started?",
    a: [
      <>
        Call{" "}
        <a href={CONTACT_PHONE_HREF} className="font-semibold text-stone-800 underline underline-offset-2">{CONTACT_PHONE}</a> or email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-stone-800 underline underline-offset-2">{CONTACT_EMAIL}</a> to book
        a free 15-minute consultation call.
      </>,
    ],
  },
];

export const VisitFAQ = () => {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-16 sm:py-24" data-testid="visit-faq">
      <div className="max-w-4xl">
        <h2 className="font-display text-5xl sm:text-6xl lg:text-[5.25rem] text-stone-900 leading-[0.98] mb-3">Companionship visit FAQs</h2>
        <p className="text-lg text-stone-500 mb-10">Common questions about visits with Voallen</p>
        <div className="border-t border-stone-200">
          {visitFaqs.map((item, i) => {
            const isOpen = i === open;
            return (
              <div key={item.q} className="border-b border-stone-200">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center gap-4 py-6 text-left"
                  data-testid={`visit-faq-${i}`}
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
                      <div className="pl-9 pb-6 space-y-4 text-lg text-stone-600 leading-relaxed">
                        {item.a.map((para, j) => (
                          <p key={j}>{para}</p>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <a
            href={CONTACT_PHONE_HREF}
            className="btn-primary rounded-full inline-flex items-center justify-center gap-2 px-6 py-4"
          >
            <Phone className="w-5 h-5" /> Call {CONTACT_PHONE}
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="btn-outline rounded-full inline-flex items-center justify-center gap-2 px-6 py-4 text-stone-800 font-semibold"
          >
            <Mail className="w-5 h-5" /> Email us
          </a>
        </div>
      </div>
    </section>
  );
};
