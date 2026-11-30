import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { entrySlug, type DiaryEntry } from "../content";
import { ImageReveal, EASE } from "./Motion";
import { ArrowRight } from "./icons";

/** Diary entry card. `feature` lays it out wide, photo beside the text. */
export default function DiaryCard({
  entry,
  readLabel,
  feature = false,
  delay = 0,
}: {
  entry: DiaryEntry;
  readLabel: string;
  feature?: boolean;
  delay?: number;
}) {
  const to = `/diary/${entrySlug(entry)}`;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: EASE }}
      className={`group relative h-full overflow-hidden rounded-[1.75rem] border border-brand-charcoal/[0.06] bg-white shadow-card transition-shadow duration-500 hover:shadow-lift ${
        feature ? "grid lg:grid-cols-[1.15fr_0.85fr]" : "flex flex-col"
      }`}
    >
      <ImageReveal
        delay={delay}
        className={`relative m-2 overflow-hidden rounded-[1.35rem] bg-brand-cream-deep ${
          feature ? "aspect-[4/3] lg:mb-2 lg:mr-0 lg:aspect-auto lg:min-h-[420px]" : "mb-0 aspect-[4/3]"
        }`}
      >
        {entry.cover && (
          <img
            src={entry.cover}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </ImageReveal>

      <div className={`flex flex-1 flex-col ${feature ? "justify-center p-8 sm:p-10 lg:p-12" : "p-6 pt-5 sm:p-7 sm:pt-6"}`}>
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand-ochre">
          {entry.date && <span>{entry.date}</span>}
          {entry.date && entry.author && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-yellow-deep" />}
          {entry.author && <span className="text-brand-charcoal/60">{entry.author}</span>}
        </p>
        <h3
          className={`mt-3 text-balance font-display font-semibold leading-snug tracking-tight text-brand-charcoal ${
            feature ? "text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15]" : "text-[1.4rem]"
          }`}
        >
          {/* The whole card is the link target; the heading carries its name. */}
          <Link to={to} className="after:absolute after:inset-0 after:content-['']">
            {entry.title}
          </Link>
        </h3>
        <p className={`mt-3 flex-1 text-pretty leading-relaxed text-brand-charcoal/80 ${feature ? "text-body-lg" : "text-sm"}`}>
          {entry.excerpt}
        </p>
        <span className="link-arrow mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-brand-ochre">
          {readLabel}
          <ArrowRight size={16} />
        </span>
      </div>
    </motion.article>
  );
}
