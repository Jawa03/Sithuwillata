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
    <section className="bg-white pt-20 sm:pt-28">
      <div className="container-x">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow">{t.eyebrows.mission}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="h-display text-section mt-6 text-brand-charcoal">
              {a.missionTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-7 max-w-2xl text-pretty text-body-lg text-brand-charcoal/80">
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
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow={t.eyebrows.pillars}
                title={p.title}
                align="left"
              />
            </div>
          </div>
          <motion.ol
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-120px" }}
            variants={pillarGrid}
            className="border-t border-brand-charcoal/15 lg:col-span-8"
          >
            {p.items.map((item, i) => (
              <motion.li
                key={item.title}
                variants={pillarPanel}
                className="grid gap-4 border-b border-brand-charcoal/15 py-9 sm:grid-cols-[6rem_1fr] sm:gap-8 sm:py-11"
              >
                <motion.span
                  variants={pillarPlaque}
                  aria-hidden="true"
                  className="font-display text-5xl font-semibold leading-none tracking-tight text-brand-yellow-deep"
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.span>
                <div>
                  <h3 className="h-display text-2xl text-brand-charcoal sm:text-[1.75rem]">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-pretty text-body-lg text-brand-charcoal/80">
                    {item.text}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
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
    <section className="wash-dark section">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.eyebrows.values}
          title={v.title}
          align="left"
          tone="light"
        />
        <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <RevealItem key={item.title} className="h-full">
              <div className="group flex h-full flex-col bg-brand-charcoal-deep p-8 transition-colors duration-500 hover:bg-[#32322e] lg:p-9">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-yellow text-brand-ink transition-transform duration-500 ease-out-expo group-hover:-rotate-6">
                  <item.Icon size={26} />
                </span>
                <h3 className="mt-8 font-display text-2xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-pretty text-[15px] leading-relaxed text-white/70">
                  {item.text}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/** Closing belief: a large typographic quote on the warm page ground. */
export function Founder() {
  const { t } = useLanguage();
  const f = t.aboutPage.founder;
  return (
    <section className="bg-brand-cream section">
      <div className="container-x">
        <Reveal>
          <figure className="mx-auto max-w-4xl text-center">
            <Quote className="mx-auto text-brand-yellow-deep" size={52} />
            <blockquote className="h-display text-statement mt-8 text-brand-charcoal">
              {f.quote}
            </blockquote>
            <figcaption className="mt-10 flex flex-col items-center gap-1">
              <span className="h-px w-12 bg-brand-yellow-deep" aria-hidden="true" />
              <span className="mt-4 text-base font-semibold text-brand-charcoal">{f.name}</span>
              <span className="text-sm text-brand-charcoal/70">{f.role}</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
