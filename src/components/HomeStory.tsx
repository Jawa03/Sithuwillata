import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import Counter from "./Counter";
import { useLanguage } from "../i18n";
import { useContent } from "../content";
import { ArrowRight, Check } from "./icons";

/**
 * "Our story": an asymmetric split with an overlapping stat card on the
 * imagery. Warm, human, and the first place we tell people who we are.
 */
export default function HomeStory() {
  const { t } = useLanguage();
  const { story } = useContent();
  const s = t.homeStory;

  return (
    <section className="bg-brand-cream section">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Imagery: a main photo, an inset second photo and a stat card */}
          <Reveal direction="right" className="relative order-1">
            <div className="relative pb-10 sm:pb-14 lg:pr-14">
              <motion.div
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift"
              >
                <img
                  src={story.image}
                  alt="Volunteers preparing school supplies"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/30 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-charcoal shadow-soft backdrop-blur">
                  {t.eyebrows.since} 2021
                </span>
              </motion.div>

              {/* Inset photo, overlapping the lower right corner */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-0 right-0 hidden aspect-square w-[42%] overflow-hidden rounded-3xl border-[6px] border-brand-cream shadow-lift sm:block"
              >
                <img
                  src="/images/prep/prep-market-counter.jpg"
                  alt="Buying supplies at a Pettah market counter"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </motion.div>

              {/* Overlapping stat card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-0 left-4 rounded-3xl bg-brand-yellow p-6 shadow-glow sm:left-8"
              >
                <p className="font-display text-4xl font-semibold tracking-tight text-brand-ink">
                  <Counter value={s.statValue} suffix={s.statSuffix} />
                </p>
                <p className="mt-1 max-w-[9rem] text-sm font-medium leading-snug text-brand-ink/80">
                  {s.statLabel}
                </p>
              </motion.div>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="order-2">
            <Reveal>
              <p className="eyebrow">{t.eyebrows.story}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h-display text-section mt-5 text-brand-charcoal">
                {s.title}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-lg text-pretty text-body-lg text-brand-charcoal/80">
                {s.body}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="mt-8 divide-y divide-brand-charcoal/10 border-y border-brand-charcoal/10">
                {s.points.map((point) => (
                  <li key={point} className="flex items-center gap-4 py-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-brand-ink">
                      <Check size={14} />
                    </span>
                    <span className="text-[15px] font-medium text-brand-charcoal/85">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <Link
                to="/about"
                className="btn-dark mt-9 text-base"
              >
                {s.cta}
                <ArrowRight />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
