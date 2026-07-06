import { motion } from "framer-motion";
import Reveal, { RevealGroup, RevealItem } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../i18n";
import { Quote, Seed, Compass, Heart, Sparkle } from "./icons";

/** Large, centred mission statement — the emotional thesis of the org. */
export function AboutMission() {
  const { t } = useLanguage();
  const a = t.aboutPage;
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">{a.missionEyebrow}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 h-display text-section text-brand-charcoal">
              {a.missionTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 text-pretty text-xl leading-relaxed text-brand-charcoal/70">
              {a.missionBody}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const VALUE_ICONS = [Heart, Sparkle, Seed, Compass];

/** Four guiding values as premium cards with warm icon chips. */
export function Values() {
  const { t } = useLanguage();
  const v = t.aboutPage.values;
  const items = v.items.map((item, i) => ({ ...item, Icon: VALUE_ICONS[i] }));

  return (
    <section className="bg-brand-cream py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={v.eyebrow} title={v.title} align="left" />
        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <RevealItem key={item.title} className="h-full">
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="group flex h-full flex-col rounded-[1.75rem] border border-brand-charcoal/5 bg-white p-7 shadow-card"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-yellow/15 text-brand-yellow-deep transition-all duration-500 ease-out-expo group-hover:bg-brand-yellow group-hover:text-brand-ink group-hover:-rotate-6">
                  <item.Icon size={26} />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold text-brand-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-pretty text-sm leading-relaxed text-brand-charcoal/70">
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

/** Founder note — a full-width warm quote band. */
export function Founder() {
  const { t } = useLanguage();
  const f = t.aboutPage.founder;
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] wash-dark px-8 py-16 sm:px-14 sm:py-20 lg:px-20">
            <Quote className="text-brand-yellow" size={56} />
            <blockquote className="mt-6 max-w-3xl font-display text-3xl font-medium leading-[1.25] tracking-tight text-white sm:text-4xl">
              {f.quote}
            </blockquote>
            <div className="mt-9 flex items-center gap-4">
              <span className="h-px w-12 bg-brand-yellow" />
              <div>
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
