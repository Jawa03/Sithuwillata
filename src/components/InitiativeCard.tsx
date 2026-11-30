import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { initiativeLabel, initiativeSlug, type Initiative } from "../content";
import { ImageReveal, EASE } from "./Motion";
import { ArrowRight, MapPin } from "./icons";

/** A project or seminar series, laid out wide: photo one side, details the other. */
export default function InitiativeCard({
  item,
  viewLabel,
  flip = false,
}: {
  item: Initiative;
  viewLabel: string;
  flip?: boolean;
}) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="group relative grid overflow-hidden rounded-[2rem] border border-brand-charcoal/[0.06] bg-white shadow-card transition-shadow duration-500 hover:shadow-lift lg:grid-cols-[1.15fr_0.85fr]"
    >
      <ImageReveal
        className={`m-2 aspect-[4/3] overflow-hidden rounded-[1.6rem] bg-brand-cream-deep lg:aspect-auto lg:min-h-[440px] ${
          flip ? "lg:order-2" : ""
        }`}
      >
        {item.cover && (
          <img src={item.cover} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        )}
        <span className="absolute left-5 top-5 rounded-full bg-brand-yellow px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink">
          {initiativeLabel(item)}
        </span>
      </ImageReveal>

      <div className={`flex flex-col justify-center p-8 sm:p-10 lg:p-12 ${flip ? "lg:order-1" : ""}`}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-ochre">
          {item.date && <span>{item.date}</span>}
          {item.date && item.place && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-yellow-deep" />}
          {item.place && (
            <span className="inline-flex items-center gap-1.5 text-brand-charcoal/60">
              <MapPin size={13} />
              {item.place}
            </span>
          )}
        </p>
        <h3 className="mt-4 text-balance font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-tight text-brand-charcoal">
          <Link to={`/projects/${initiativeSlug(item)}`} className="after:absolute after:inset-0 after:content-['']">
            {item.title || initiativeLabel(item)}
          </Link>
        </h3>
        <p className="mt-4 text-pretty text-body-lg text-brand-charcoal/80">{item.summary}</p>
        <span className="link-arrow mt-7 inline-flex items-center gap-2 self-start text-sm font-semibold text-brand-ochre">
          {viewLabel}
          <ArrowRight size={16} />
        </span>
      </div>
    </motion.article>
  );
}
