import { motion } from "framer-motion";
import { SiteHeader, usePageTitle } from "@/components/site-chrome";
import { SiteFooter } from "@/components/voallen-home-extras";
import { CONTACT_PHONE_HREF } from "@/components/voallen-sections";
import { AboutSplit, PillLink, SectionHead, reveal } from "@/components/voallen-showcase";

// Stories: a gallery of visit moments, in the place a portfolio has its
// "Projects" page. A rounded photo hero with a green tint, an intro row, then
// a photo grid. PLACEHOLDER: the stories are examples of typical visits, not
// real clients. George: swap in real stories (shared with permission) by
// editing STORIES below.

const STORIES = [
  {
    src: "/voallen/celebration-gathering.jpg",
    alt: "Friends and family laughing together at an outdoor gathering.",
    tag: "Birthday visit",
    title: "A ninetieth with a full table",
    body: "Their companion helped set the table, kept the stories flowing and sent the family photos of every candle, with permission.",
    wide: true,
  },
  {
    src: "/voallen/window.jpg",
    alt: "An older woman holding hands with a companion while looking out a window.",
    tag: "Hospice companionship",
    title: "A quiet hand to hold",
    body: "Calm afternoons by the window, with music they loved and a note home after each visit.",
    position: "center 35%",
  },
  {
    src: "/voallen/photo-album.jpg",
    alt: "A companion and an older woman looking through a photo album on a sofa.",
    tag: "Weekly visits",
    title: "Every photo has a story",
    body: "One album a week, one memory at a time. The family now hears the stories too.",
  },
  {
    src: "/voallen/groceries.jpg",
    alt: "A young man handing an older woman a grocery bag, both smiling.",
    tag: "Accompanied outing",
    title: "The Saturday market run",
    body: "A short walk, the same stall each week and a chat with everyone on the way.",
    position: "center 25%",
  },
  {
    src: "/voallen/service-calls.jpg",
    alt: "A smiling older woman holding a phone during a video call in her garden.",
    tag: "Video calls",
    title: "Grandkids, on the big screen",
    body: "We set up the call, hold the tablet and make sure nobody misses a wave.",
    position: "45% center",
  },
  {
    src: "/voallen/breakfast.jpg",
    alt: "A young companion sharing breakfast with an older woman at her kitchen table.",
    tag: "Morning company",
    title: "Breakfast, the slow way",
    body: "Toast, jam and the morning paper read aloud, at exactly the pace she likes.",
    position: "center 40%",
  },
  {
    src: "/voallen/hero.jpg",
    alt: "A companion and an older woman laughing together over coffee at sunset.",
    tag: "Afternoon visits",
    title: "Coffee at golden hour",
    body: "Two cups, one long story and the kind of laugh that carries across the room.",
    position: "center 40%",
    wide: true,
  },
];

const StoriesHero = () => (
  <div className="px-2.5 sm:px-3 pt-2.5 sm:pt-3">
    <section
      className="relative isolate overflow-hidden rounded-[28px] sm:rounded-[40px] bg-[#1c2617] h-[78svh] min-h-[520px] max-h-[820px] text-white"
      data-testid="stories-hero"
    >
      <img
        src="/voallen/hero-walk.jpg"
        alt="An older woman walking arm in arm with a smiling companion in an autumn park."
        className="absolute inset-0 -z-10 w-full h-full object-cover object-[80%_30%] md:object-[60%_35%]"
        fetchpriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-[#1f3a1c]/40 mix-blend-multiply" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-40 -z-10 bg-gradient-to-b from-[#101a0d]/55 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-[60%] -z-10 bg-gradient-to-t from-[#101a0d]/85 to-transparent" aria-hidden="true" />

      <div className="relative h-full max-w-[1360px] mx-auto px-5 sm:px-10 flex flex-col justify-end pb-10 sm:pb-14">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <motion.div {...reveal}>
            <p className="font-serif-accent text-[20px] sm:text-[24px] text-[#c5dc84] mb-2">Visit moments</p>
            <h1 className="font-display !text-white leading-[0.95]" style={{ fontSize: "clamp(3.5rem, 11vw, 9rem)" }}>
              Stories
            </h1>
          </motion.div>
          <motion.div {...reveal} className="lg:max-w-[340px] lg:pb-4">
            <p className="text-lg font-semibold !text-white mb-1">Real company, real moments</p>
            <p className="text-[15px] sm:text-base !text-white/80">
              A look at the small, warm moments a Voallen visit is made of, from birthdays to quiet afternoons.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  </div>
);

// "Selected moments": the section head plus a grid of story cards. The home
// page shows it right after the hero with the first two stories; the Stories
// page shows every story.
const StoryCard = ({ s, i }) => (
  <motion.article
    {...reveal}
    transition={{ ...reveal.transition, delay: (i % 3) * 0.05 }}
    className={s.wide ? "sm:col-span-2" : ""}
    data-testid="story-card"
  >
    <div className={`relative rounded-[24px] overflow-hidden bg-stone-200 ${s.wide ? "aspect-[4/5] sm:aspect-[16/10]" : "aspect-[4/5]"}`}>
      <img
        src={s.src}
        alt={s.alt}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
        style={{ objectPosition: s.position || "center" }}
        loading="lazy"
      />
      <span className="absolute left-4 top-4 rounded-full bg-[#f5f2ec]/90 px-3 py-1 text-[12px] font-semibold text-[#14170f]">
        {s.tag}
      </span>
    </div>
    <div className="pt-4">
      <h3 className="font-display !text-2xl sm:!text-[28px] !leading-tight !tracking-[-0.02em] text-stone-900 mb-1.5">{s.title}</h3>
      <p className="text-[15px] text-stone-500 max-w-xl">{s.body}</p>
    </div>
  </motion.article>
);

export const SelectedMoments = ({
  limit,
  eyebrow = "Selected moments",
  title = "Bringing families closer, one visit at a time",
  aside = "A collection of the visits we love most: celebrations, outings, video calls and the quiet hours in between.",
  cta = <PillLink href={CONTACT_PHONE_HREF}>Get in touch</PillLink>,
}) => (
  <>
    <SectionHead eyebrow={eyebrow} title={title} aside={aside}>
      <div className="mt-6">{cta}</div>
    </SectionHead>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10 sm:gap-y-14">
      {(limit ? STORIES.slice(0, limit) : STORIES).map((s, i) => (
        <StoryCard key={s.title} s={s} i={i} />
      ))}
    </div>
  </>
);

// On the home page, right after the hero: the same layout, worded as an
// introduction to Voallen.
export const SelectedMomentsSection = () => (
  <section className="pt-16 sm:pt-24 pb-4" data-testid="selected-moments">
    <SelectedMoments
      limit={2}
      eyebrow={null}
      title="Companion. Listener. Familiar face."
      aside="Warm company for adults of all ages and abilities, with proof for the family: the same friendly companion every visit, and a personal update after each one."
      cta={<PillLink to="/about">Read more</PillLink>}
    />
  </section>
);

export const StoriesPage = () => {
  usePageTitle("Stories");
  return (
    <div className="min-h-screen bg-page">
      <SiteHeader overlay />
      <StoriesHero />

      <main className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-4 sm:pt-8">
        <AboutSplit />

        <SelectedMoments />

        <p className="text-[13px] text-stone-400 mt-12 max-w-xl">
          These stories describe typical visits. Real stories from Voallen families, shared with their permission, are on the way.
        </p>
      </main>

      <SiteFooter />
    </div>
  );
};
