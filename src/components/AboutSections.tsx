import { motion, type Variants } from "framer-motion";
import Reveal, { RevealGroup, RevealItem } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../i18n";
import { Quote, Seed, Heart, Book, Users } from "./icons";

/** The belief statement: the emotional thesis of the organisation. */
export function AboutMission() {
  const { t } = useLanguage();
  const a = t.aboutPage;
  return (
    <section className="bg-white section">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 className="h-display text-section text-brand-charcoal">
              {a.missionTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 text-pretty text-body-lg text-brand-charcoal/80">
              {a.missionBody}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/*
 * The four brand pillars, animated as a foundation being laid.
 *
 * The deck orders the pillars causally: potential is the ground truth,
 * opportunity acts on it, community multiplies it, lasting impact is what
 * remains. So each panel rises from below and settles with the soft
 * overshoot of a column taking weight, strictly one after another. A
 * pillar only stands once the one before it is in place. The numbered
 * plaque fades in last, once its column is standing. Movement is vertical
 * only and plays once: foundations, once set, don't move again.
 */
const pillarGrid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.22 } },
};
const pillarPanel: Variants = {
  hidden: { opacity: 0, y: 64 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 70, damping: 15 },
  },
};
const pillarPlaque: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, delay: 0.35 } },
};

export function Pillars() {
  const { t } = useLanguage();
  const p = t.aboutPage.pillars;
  return (
    <section className="bg-brand-cream section">
      <div className="container-x">
        <SectionHeading title={p.title} align="left" />
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-120px" }}
          variants={pillarGrid}
          className="mt-12 grid gap-6 sm:grid-cols-2"
        >
          {p.items.map((item, i) => (
            <motion.div key={item.title} variants={pillarPanel} className="h-full">
              <div className="flex h-full flex-col rounded-[2rem] border border-brand-charcoal/10 bg-white p-8 shadow-card sm:p-9">
                <motion.span
                  variants={pillarPlaque}
                  aria-hidden="true"
                  className="font-display text-3xl font-semibold leading-none text-brand-ochre/80"
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.span>
                <h3 className="mt-5 h-display text-xl text-brand-charcoal sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-4 text-pretty text-[15px] leading-relaxed text-brand-charcoal/80">
                  {item.text}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Potential → Seed, Compassion → Heart, Opportunity → Book, Community → Users.
const VALUE_ICONS = [Seed, Heart, Book, Users];

/** The four brand values as quiet cards with icon chips. */
export function Values() {
  const { t } = useLanguage();
  const v = t.aboutPage.values;
  const items = v.items.map((item, i) => ({ ...item, Icon: VALUE_ICONS[i] }));

  return (
    <section className="bg-white section">
      <div className="container-x">
        <SectionHeading title={v.title} align="left" />
        <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <RevealItem key={item.title} className="h-full">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="group flex h-full flex-col rounded-3xl border border-brand-charcoal/10 bg-brand-cream p-7 transition-shadow duration-500 hover:shadow-lift"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-ochre shadow-soft transition-all duration-500 ease-out-expo group-hover:scale-105 group-hover:bg-brand-yellow group-hover:text-brand-ink">
                  <item.Icon size={26} />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold text-brand-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-pretty text-sm leading-relaxed text-brand-charcoal/80">
                  {item.text}
                </p>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/** Closing belief: a full-width dark quote band. */
export function Founder() {
  const { t } = useLanguage();
  const f = t.aboutPage.founder;
  return (
    <section className="bg-white section">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] wash-dark px-8 py-16 sm:px-14 sm:py-20 lg:px-20">
            {/* Ambient blooms drifting behind the quote, purely decorative. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 animate-drift rounded-full bg-brand-yellow/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 animate-drift-slow rounded-full bg-brand-yellow/[0.06] blur-3xl"
            />
            <div className="relative">
              <Quote className="text-brand-yellow/80" size={48} />
              <blockquote className="mt-6 max-w-3xl h-display text-2xl text-brand-cream sm:text-3xl">
                {f.quote}
              </blockquote>
              <div className="mt-9">
                <p className="text-base font-semibold text-white">{f.name}</p>
                <p className="text-sm text-white/65">{f.role}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
