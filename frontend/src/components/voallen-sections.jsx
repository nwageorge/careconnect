import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Phone, Mail, Plus, Minus, ArrowRight } from "lucide-react";

// Home page sections adapted from the Voallen companionship website:
// Our Services, Thoughtful visits, Simple ways to stay connected, and Your questions answered.
// They use the app's own stone palette, rounded cards and type so they sit with the rest of the build.

export const CONTACT_PHONE = "(215) 596-1460";
export const CONTACT_PHONE_HREF = "tel:+12155961460";
export const CONTACT_EMAIL = "info@voallenconcierge.com";

const Eyebrow = ({ children }) => (
  <p className="eyebrow mb-4">{children}</p>
);

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { type: "spring", stiffness: 100, damping: 20 },
};

/* ---------------------------------------------------------------- Our Services */

const services = [
  {
    label: "Birthday & Special Occasion Visits",
    title: "Make room for special moments.",
    description: "Companionship visits for birthdays and special occasions, so there is someone to share the moment.",
    image: "/voallen/celebration-gathering.jpg",
    alt: "Family and friends laughing together at an outdoor gathering.",
    note: "Birthday & special occasion visits",
  },
  {
    label: "Friendly Companionship Visits",
    title: "A friendly face. Meaningful company.",
    description: "One consistent companion for adults of all ages and abilities, at home, in nursing homes, and in assisted living.",
    image: "/voallen/groceries.jpg",
    alt: "A young man and an older woman smiling at each other as he hands her a grocery bag.",
    position: "center 25%",
    note: "Friendly companionship",
  },
  {
    label: "Hospice Companionship Visits",
    title: "A calm, caring presence.",
    description: "Nonmedical companionship visits for loved ones receiving hospice care, with time for gentle conversation and a reassuring presence.",
    image: "/voallen/window.jpg",
    alt: "An older woman holding hands with a companion while looking out a window.",
    position: "center 35%",
    note: "Hospice companionship",
  },
  {
    label: "Hospital Sitter Companionship",
    title: "A familiar face at the bedside.",
    description: "Hospital sitter companionship during a hospital stay, with a four-hour shift minimum, so loved ones have attentive, friendly company.",
    image: "/voallen/hero.jpg",
    alt: "An older woman and a companion sitting together by a window.",
    position: "center 35%",
    note: "Hospital sitter companionship",
  },
  {
    label: "Respite Visits",
    title: "Time for family caregivers to rest.",
    description: "Companionship respite gives family caregivers time to rest and recharge, knowing their loved one is in good company.",
    image: "/voallen/stairs.jpg",
    alt: "A young man walking an older woman up the stairs, carrying her groceries.",
    position: "center 30%",
    note: "Respite visits",
  },
  {
    label: "Reading, Games & Social Engagement",
    title: "Time for shared interests.",
    description: "Reading, games, and social engagement offer simple, personal ways to spend meaningful time together.",
    image: "/voallen/photo-album.jpg",
    alt: "An older woman and a companion looking through a photo album by the window.",
    note: "Reading, games & social time",
  },
  {
    label: "Family Video Call Assistance",
    title: "Familiar faces, a little closer.",
    description: "Assistance with family video calls helps your loved one stay connected with family and friends.",
    image: "/voallen/service-calls.jpg",
    alt: "An older woman smiling while using a phone outdoors.",
    note: "Family video call assistance",
  },
  {
    label: "Visit Updates to Authorized Family Members",
    title: "Connection for them. Reassurance for you.",
    description: "Authorized family members receive a personal update after every visit; photos are shared only with written permission.",
    image: "/voallen/breakfast.jpg",
    alt: "An older woman and a younger woman sharing breakfast at the kitchen table.",
    position: "center 40%",
    note: "Updates for authorized family",
  },
];

/* Phone/tablet version of the services list: each row opens its own photo and
   description underneath, and closes again when tapped. */
const MobileServicesAccordion = ({ open, setOpen }) => (
  <div className="lg:hidden border-b border-stone-200" data-testid="services-accordion">
    {services.map((s, i) => {
      const isOpen = i === open;
      return (
        <div key={s.label} className="border-t border-stone-200">
          <button
            type="button"
            id={`service-acc-${i}`}
            aria-expanded={isOpen}
            aria-controls={`service-acc-panel-${i}`}
            onClick={() => setOpen(isOpen ? null : i)}
            className="group w-full grid grid-cols-[2rem_1fr_auto] sm:grid-cols-[2.5rem_1fr_auto] items-center gap-3 py-3.5 sm:py-[18px] text-left bg-transparent"
            data-testid={`service-acc-${i}`}
          >
            <span className={`font-serif-accent text-[15px] sm:text-[16px] transition-colors ${isOpen ? "text-olive" : "text-stone-400"}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className={`text-[17px] sm:text-[19px] leading-snug tracking-[-0.01em] transition-colors ${isOpen ? "text-olive font-semibold" : "text-stone-800 font-medium"}`}>
              {s.label}
            </span>
            <span
              className={`inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full transition-all duration-300 ${
                isOpen ? "btn-green" : "border border-stone-300 text-stone-500"
              }`}
              aria-hidden="true"
            >
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
            </span>
          </button>
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                id={`service-acc-panel-${i}`}
                role="region"
                aria-labelledby={`service-acc-${i}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pb-6">
                  <div className="relative rounded-[20px] overflow-hidden bg-stone-100 aspect-[4/3]">
                    <img
                      src={s.image}
                      alt={s.alt}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover"
                      style={{ objectPosition: s.position || "center" }}
                    />
                    <span className="absolute left-3 bottom-3 px-3.5 py-1.5 rounded-full bg-[#f5f2ec]/95 text-[13px] font-medium text-[#14170f]">
                      {s.note}
                    </span>
                  </div>
                  <h3 className="font-display text-[28px] sm:text-4xl text-stone-900 leading-[1.02] mt-5 mb-2.5">{s.title}</h3>
                  <p className="text-[16px] sm:text-[17px] text-stone-600 leading-relaxed mb-5">{s.description}</p>
                  <Link
                    to="/visits"
                    className="group btn-green inline-flex items-center gap-3 rounded-full pl-5 pr-1.5 py-1.5 text-[15px] whitespace-nowrap"
                  >
                    Ask about a visit
                    <span className="pill-arrow"><ArrowRight className="w-4 h-4" /></span>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    })}
  </div>
);

export const OurServicesSection = () => {
  const [active, setActive] = useState(0);
  const service = services[active];
  // Phones and tablets: an accordion. Tapping a service opens its photo and
  // text right under it; tapping it again closes it.
  const [open, setOpen] = useState(0);

  return (
    <section id="our-services" className="pt-10 sm:pt-14 pb-16 sm:pb-24 scroll-mt-24" data-testid="our-services-section">
      {/* Intro sits top left, right under the hero */}
      <motion.div {...reveal} className="max-w-3xl mb-8 sm:mb-10">
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-stone-900 leading-[0.98]">Get to know our services</h2>
      </motion.div>

      <MobileServicesAccordion open={open} setOpen={setOpen} />

      <div className="hidden lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-8 lg:gap-14 items-start">
        {/* Service names as words only: a numbered, ruled list. Each one is a
            button that shows that service beside it. On phones the list sits
            above the picture. */}
        <div role="tablist" aria-label="Our services" aria-orientation="vertical" className="border-b border-stone-200">
          {services.map((s, i) => {
            const selected = i === active;
            return (
              <button
                key={s.label}
                role="tab"
                id={`service-tab-${i}`}
                aria-selected={selected}
                aria-controls="service-panel"
                onClick={() => setActive(i)}
                className="group w-full grid grid-cols-[2rem_1fr_auto] sm:grid-cols-[2.5rem_1fr_auto] items-center gap-3 py-3.5 sm:py-[18px] border-t border-stone-200 text-left bg-transparent"
                data-testid={`service-tab-${i}`}
              >
                <span className={`font-serif-accent text-[15px] sm:text-[16px] transition-colors ${selected ? "text-olive" : "text-stone-400 group-hover:text-olive"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`text-[17px] sm:text-[19px] lg:text-[20px] leading-snug tracking-[-0.01em] transition-colors ${
                    selected ? "text-olive font-semibold" : "text-stone-800 font-medium group-hover:text-olive"
                  }`}
                >
                  {s.label}
                </span>
                <span
                  className={`inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full transition-all duration-300 ${
                    selected
                      ? "btn-green"
                      : "border border-stone-300 text-stone-500 group-hover:border-[var(--olive)] group-hover:text-olive"
                  }`}
                  aria-hidden="true"
                >
                  <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-300 ${selected ? "" : "-rotate-45 group-hover:rotate-0"}`} />
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected service */}
        <div
          id="service-panel"
          role="tabpanel"
          aria-labelledby={`service-tab-${active}`}
          className="lg:sticky lg:top-28"
        >
          <div className="relative rounded-[24px] overflow-hidden bg-stone-100 aspect-[4/3]">
            <AnimatePresence mode="wait">
              <motion.img
                key={service.image}
                src={service.image}
                alt={service.alt}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: service.position || "center" }}
              />
            </AnimatePresence>
            <span className="absolute left-4 bottom-4 px-4 py-2 rounded-full bg-[#f5f2ec]/95 text-sm font-medium text-[#14170f]">
              {service.note}
            </span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="pt-6 sm:pt-7 grid sm:grid-cols-[1fr_auto] gap-5 sm:gap-8 sm:items-end"
            >
              <div>
                <h3 className="font-display text-3xl sm:text-4xl text-stone-900 leading-[1] mb-3">{service.title}</h3>
                <p className="text-[17px] text-stone-600 leading-relaxed">{service.description}</p>
              </div>
              <Link
                to="/visits"
                data-testid="ask-about-visit"
                className="group btn-green self-start sm:self-end inline-flex items-center gap-3 rounded-full pl-5 pr-1.5 py-1.5 text-[15px] whitespace-nowrap"
              >
                Ask about a visit
                <span className="pill-arrow"><ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" /></span>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

/* --------------------------------------------- Thoughtful visits section */

export const ThoughtfulVisitsSection = () => (
  <section className="py-16 sm:py-24" data-testid="thoughtful-visits-section">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <motion.div {...reveal}>
        <Eyebrow>A trusted, professional approach</Eyebrow>
        <h2 className="font-display text-5xl sm:text-6xl lg:text-[5.25rem] text-stone-900 leading-[0.98] mb-6">
          Thoughtful visits.
          <br />
          Personal connection.
        </h2>
        <p className="text-xl text-stone-600 leading-relaxed mb-8 max-w-md">
          Founded and led by a licensed Personal Care Home Administrator and Assisted Living Administrator.
        </p>
        <a
          href="#our-services"
          className="btn-primary rounded-full inline-block px-8 py-4"
        >
          Explore our services
        </a>
      </motion.div>

      <motion.figure {...reveal} className="flex flex-col">
        <div className="rounded-[20px] overflow-hidden bg-stone-100 aspect-[3/4] max-h-[640px] shadow-lg">
          <img
            src="/voallen/stairs.jpg"
            alt="A young man walking an older woman up the stairs, carrying her groceries."
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <figcaption className="mt-4 text-sm text-stone-500 text-center">Good company, at their pace.</figcaption>
      </motion.figure>
    </div>
  </section>
);

/* ------------------------------------------ Simple ways to stay connected */

const connectionItems = [
  {
    title: "Companionship",
    body: "Personalized visits and meaningful time together.",
    image: "/voallen/breakfast.jpg",
    alt: "An older woman and a younger woman sharing breakfast at the kitchen table.",
  },
  {
    title: "Shared activities",
    body: "Reading, games, and social engagement shaped around familiar interests.",
    image: "/voallen/breakfast.jpg",
    alt: "An older woman and a younger woman sharing breakfast at the kitchen table.",
  },
  {
    title: "Family video calls",
    body: "Assistance connecting your loved one with family through a video call.",
    image: "/voallen/window.jpg",
    alt: "An older woman holding hands with a companion while looking out a window.",
  },
  {
    title: "Family updates",
    body: "A personal update after every visit for authorized family members.",
    image: "/voallen/window.jpg",
    alt: "An older woman holding hands with a companion while looking out a window.",
  },
];

export const StayConnectedSection = () => {
  const [open, setOpen] = useState(0);
  const item = connectionItems[open];

  return (
    <section id="stay-connected" className="py-16 sm:py-24 scroll-mt-24" data-testid="stay-connected-section">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div {...reveal} className="order-2 lg:order-1 relative rounded-[20px] overflow-hidden bg-stone-100 aspect-[4/5] max-h-[620px] shadow-lg">
          <AnimatePresence initial={false}>
            <motion.img
              key={item.image}
              src={item.image}
              alt={item.alt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
          </AnimatePresence>
          <span className="absolute left-4 bottom-4 px-4 py-2 rounded-full bg-white/95 text-sm font-medium text-stone-800 shadow-sm">
            {item.title}
          </span>
        </motion.div>

        <motion.div {...reveal} className="order-1 lg:order-2">
          <Eyebrow>Companionship, with family connection</Eyebrow>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-[5.25rem] text-stone-900 leading-[0.98] mb-4">
            Simple ways to
            <br />
            stay connected.
          </h2>
          <p className="text-lg sm:text-xl text-stone-500 mb-8">
            Friendly visits. Shared interests.
            <br />
            Thoughtful updates for authorized family.
          </p>
          <div className="border-t border-stone-200">
            {connectionItems.map((item, i) => {
              const isOpen = i === open;
              return (
                <div key={item.title} className="border-b border-stone-200">
                  <button
                    onClick={() => setOpen(i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between py-5 text-left"
                    data-testid={`stay-connected-${i}`}
                  >
                    <span className={`text-lg ${isOpen ? "font-semibold text-stone-900" : "font-medium text-stone-700"}`}>{item.title}</span>
                    {isOpen ? <Minus className="w-5 h-5 text-stone-700" /> : <Plus className="w-5 h-5 text-stone-500" />}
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
                        <p className="pb-5 text-stone-600 leading-relaxed">{item.body}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ------------------------------------------------ Your questions, answered */

const questionGroups = [
  {
    title: "About our visits",
    items: [
      { q: "What is Voallen?", a: "Voallen provides nonmedical companionship for adults of all ages and abilities (21+)." },
      { q: "Who are the visits for?", a: "Seniors and adults living with disabilities, 21 and older, at home, in nursing homes, or in assisted living, plus hospital sitter companionship during a hospital stay." },
      { q: "Does Voallen provide medical care?", a: "No. Voallen is a nonmedical companionship service and does not administer medication, assist with bathing or dressing, or provide nursing care. If a concern arises during a visit, facility staff are alerted immediately, emergency services are contacted when necessary, and the family is notified." },
    ],
  },
  {
    title: "Our services & family connection",
    items: [
      { q: "What kind of help does Voallen offer?", a: "Friendly, hospice, and hospital sitter companionship; caregiver respite; reading, games and social engagement; family video calls; birthday and special occasion visits; and accompanied outings for clients who move about independently. Voallen does not drive clients or provide personal care, housekeeping, or errands." },
      { q: "Can you assist with family video calls?", a: "Family Video Call Assistance is one of our services, helping loved ones stay connected." },
      { q: "Can family members receive updates?", a: "Yes. After every visit, authorized family members receive a personal update on how the visit went. Families decide who receives updates, visit information is never shared with anyone else, and photos are shared only with written permission." },
    ],
  },
  {
    title: "Service area & pricing",
    items: [
      { q: "What areas does Voallen serve?", a: "Voallen is based in Bensalem and serves families throughout Bucks County and surrounding areas, wherever your loved one calls home: their own home, a nursing home, or an assisted living community." },
      { q: "How much does it cost?", a: "Rates are not published. Visits have a two-hour minimum, hospital sitter shifts a four-hour minimum, and it all starts with a free 15-minute consultation." },
    ],
  },
  {
    title: "Getting in touch",
    items: [
      {
        q: "How can I learn more or discuss a visit?",
        a: (
          <>
            Call <a href={CONTACT_PHONE_HREF} className="font-semibold text-stone-800 underline underline-offset-2">{CONTACT_PHONE}</a> or email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-stone-800 underline underline-offset-2">{CONTACT_EMAIL}</a>.
          </>
        ),
      },
      { q: "Who will visit my loved one?", a: "Visits are currently provided by founder Vanessa Oriaifo, a Personal Care Home Administrator and Assisted Living Administrator. Voallen promises one consistent companion, never a stranger on rotation." },
    ],
  },
];

export const QuestionsAnsweredSection = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="your-questions" className="py-16 sm:py-24 scroll-mt-24" data-testid="questions-section">
      <div className="rounded-[20px] bg-stone-50 border border-stone-100 px-6 py-10 sm:p-12 lg:p-16 grid lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16">
        <motion.div {...reveal}>
          <Eyebrow>A little clarity, before you reach out</Eyebrow>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-[5.25rem] text-stone-900 leading-[0.98] mb-4">
            Your questions,
            <br />
            answered.
          </h2>
          <p className="text-lg sm:text-xl text-stone-500 mb-8">
            Learn about our visits
            <br />
            and how to get in touch.
          </p>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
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
        </motion.div>

        <div className="space-y-4">
          {questionGroups.map((group, i) => {
            const isOpen = i === open;
            return (
              <div key={group.title} className="op-card rounded-[20px] overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-stone-50 transition"
                  data-testid={`questions-group-${i}`}
                >
                  <span className="text-lg font-semibold text-stone-800 pr-4">{group.title}</span>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown className="w-5 h-5 text-stone-500" />
                  </motion.span>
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
                      <dl className="px-6 pb-6 space-y-5">
                        {group.items.map((item) => (
                          <div key={item.q}>
                            <dt className="font-semibold text-stone-800 mb-1">{item.q}</dt>
                            <dd className="text-stone-600 leading-relaxed">{item.a}</dd>
                          </div>
                        ))}
                      </dl>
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

/* ------------------------------------------------ Caregiver recruiting */

const caregiverSteps = [
  {
    title: "Introduce yourself",
    body: "Share a little about yourself and why you love good conversation, so Voallen can reach out when a future opening comes up.",
    image: "/voallen/photo-album.jpg",
    alt: "An older woman and a companion looking through a photo album by the window.",
    position: "center 40%",
  },
  {
    title: "Meet the founder",
    body: "Every companion is personally interviewed and selected by founder Vanessa Oriaifo, and companions are added slowly and carefully.",
    image: "/voallen/window.jpg",
    alt: "An older woman holding hands with a companion while looking out a window.",
    position: "center 35%",
  },
  {
    title: "Become a familiar face",
    body: "Each companion is trained and supervised by the founder and matched with clients as one consistent companion, visit after visit.",
    image: "/voallen/stairs.jpg",
    alt: "A young man walking an older woman up the stairs, carrying her groceries.",
    position: "center 30%",
  },
];

// Full-width cream band, three numbered steps with round photos (for future companions)
export const CaregiverJobsSection = () => (
  <section
    id="work-with-us"
    className="bg-mist py-16 sm:py-24 scroll-mt-24"
    data-testid="caregiver-jobs-section"
  >
    <div className="max-w-7xl mx-auto px-6">
      <motion.div {...reveal} className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <Eyebrow>For companions</Eyebrow>
        <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl text-stone-900 leading-[0.98] mb-4">
          Want to be one of our companions?
        </h2>
        <p className="text-lg sm:text-xl text-stone-500">
          Voallen has no openings at the moment. Kind, patient people in Bucks County who love good conversation are welcome to introduce themselves for future openings.
        </p>
      </motion.div>

      <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
        {caregiverSteps.map((step, i) => (
          <motion.li
            key={step.title}
            {...reveal}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative mb-7">
              {/* Soft offset circle behind the photo */}
              <span
                aria-hidden="true"
                className={`absolute inset-0 rounded-full bg-[#e6d9c7] dark:bg-stone-200 ${
                  i === 1 ? "-translate-x-3 -translate-y-2" : "translate-x-3 translate-y-2"
                }`}
              />
              <img
                src={step.image}
                alt={step.alt}
                className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full object-cover shadow-lg"
                style={{ objectPosition: step.position }}
                loading="lazy"
              />
              <span className="btn-primary rounded-full absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-md">
                {i + 1}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-stone-800 mb-2">{step.title}</h3>
            <p className="text-lg text-stone-600 leading-relaxed max-w-sm">{step.body}</p>
          </motion.li>
        ))}
      </ol>

      <motion.div {...reveal} className="mt-12 sm:mt-16 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          to="/caregivers"
          className="btn-primary rounded-full inline-flex items-center justify-center px-8 py-4 rounded-full text-lg"
          data-testid="caregiver-apply-btn"
        >
          Introduce Yourself
        </Link>
        <a
          href={CONTACT_PHONE_HREF}
          className="btn-outline inline-flex items-center justify-center px-8 py-4 rounded-full text-lg font-semibold"
        >
          Questions? Call {CONTACT_PHONE}
        </a>
      </motion.div>
    </div>
  </section>
);
