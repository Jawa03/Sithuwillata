import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import Counter from "./Counter";
import { useLanguage } from "../i18n";
import { useContent } from "../content";
import { ArrowRight, Check } from "./icons";

/**
 * "Our story" — an asymmetric split with an overlapping stat card on the
 * imagery. Warm, human, and the first place we tell people who we are.
 */
export default function HomeStory() {
  const { t } = useLanguage();
  const { story } = useContent();
  const s = t.homeStory;

  return (
    <section className="bg-brand-cream section">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Imagery with overlapping accents */}
          <Reveal direction="right" className="relative order-1">
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.01 }}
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
              </motion.div>

              {/* Overlapping stat card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-6 -right-4 rounded-3xl border border-brand-charcoal/5 bg-white p-6 shadow-lift sm:-right-6"
              >
                <p className="font-display text-3xl font-semibold text-brand-charcoal">
                  <Counter value={s.statValue} suffix={s.statSuffix} />
                </p>
                <p className="mt-1 max-w-[9rem] text-sm font-medium leading-snug text-brand-charcoal/60">
                  {s.statLabel}
                </p>
              </motion.div>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="order-2">
            <Reveal>
              <span className="eyebrow">{s.eyebrow}</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 h-display text-section text-brand-charcoal">
                {s.title}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-lg text-pretty text-body-lg text-brand-charcoal/70">
                {s.body}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="mt-8 space-y-4">
                {s.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-yellow/30 text-brand-ochre">
                      <Check size={14} />
                    </span>
                    <span className="text-[15px] font-medium text-brand-charcoal/80">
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
