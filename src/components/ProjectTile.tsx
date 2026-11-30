import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { initiativeHasContent, initiativeLabel, initiativeSlug, type Initiative } from "../content";
import { ImageReveal, EASE } from "./Motion";
import { ArrowRight, MapPin } from "./icons";

/**
 * A numbered project in the Projects grid. With photos or a write-up it is
 * a photo card linking to its page; until then it is a numbered card that
 * says the details are on the way, and does not link anywhere.
 */
export default function ProjectTile({
  item,
  viewLabel,
  pendingLabel,
  featured = false,
}: {
  item: Initiative;
  viewLabel: string;
  pendingLabel: string;
  /** The wide first tile in the bento grid. */
  featured?: boolean;
}) {
  const ready = initiativeHasContent(item);
  const label = initiativeLabel(item);

  if (!ready) {
    return (
      <motion.article
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.4, ease: EASE }}
        className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] wash-dark p-7 text-white shadow-card sm:p-8 ${
          featured ? "min-h-[340px] lg:min-h-[380px]" : "min-h-[340px]"
        }`}
      >
        {/* Arcs that draw themselves in once, like a route being planned */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 300"
          preserveAspectRatio="xMaxYMax slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {[150, 200, 250, 300].map((r, i) => (
            <motion.circle
              key={r}
              cx="400"
              cy="300"
              r={r}
              fill="none"
              stroke="#F4B400"
              strokeWidth="1"
              strokeOpacity={0.22 - i * 0.04}
              variants={{
                hidden: { pathLength: 0 },
                show: { pathLength: 1, transition: { duration: 1.6, delay: 0.2 + i * 0.15, ease: EASE } },
              }}
            />
          ))}
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 animate-drift rounded-full bg-brand-yellow/10 blur-3xl"
        />

        <div className="relative flex items-start justify-between gap-4">
          <span className="rounded-full border border-white/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">
            {label}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-3 py-1.5 text-[11px] font-medium text-white/75">
            <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-yellow" />
            {pendingLabel}
          </span>
        </div>

        <div className="relative">
          <span
            className={`block font-display font-semibold leading-[0.85] tracking-tight text-transparent ${
              featured ? "text-[clamp(7rem,14vw,11rem)]" : "text-[clamp(6rem,10vw,8rem)]"
            }`}
            style={{ WebkitTextStroke: "1.5px rgba(244, 180, 0, 0.85)" }}
          >
            {item.number}
          </span>
          {/* The chip already names it; a visible heading only once there's a real title. */}
          <h3 className={item.title ? "mt-4 font-display text-2xl font-semibold tracking-tight text-white" : "sr-only"}>
            {item.title || label}
          </h3>
          <span aria-hidden="true" className="mt-4 block h-px w-16 bg-brand-yellow/60 transition-all duration-500 group-hover:w-28" />
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-brand-charcoal/[0.06] bg-white shadow-card transition-shadow duration-500 hover:shadow-lift"
    >
      <ImageReveal
        className={`m-2 mb-0 overflow-hidden rounded-[1.35rem] bg-brand-cream-deep ${featured ? "aspect-[16/9]" : "aspect-[4/3]"}`}
      >
        {(item.cover || item.photos[0]) && (
          <img
            src={item.cover || item.photos[0]}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-brand-yellow px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
          {label}
        </span>
      </ImageReveal>
      <div className="flex flex-1 flex-col p-6 pt-5 sm:p-7 sm:pt-6">
        {(item.date || item.place) && (
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-ochre">
            {item.place && <MapPin size={14} />}
            {[item.place, item.date].filter(Boolean).join(" · ")}
          </p>
        )}
        <h3 className="mt-3 text-balance font-display text-[1.4rem] font-semibold leading-snug tracking-tight text-brand-charcoal">
          <Link to={`/projects/${initiativeSlug(item)}`} className="after:absolute after:inset-0 after:content-['']">
            {item.title || label}
          </Link>
        </h3>
        {item.summary && (
          <p className="mt-2.5 flex-1 text-pretty text-sm leading-relaxed text-brand-charcoal/80">{item.summary}</p>
        )}
        <span className="link-arrow mt-5 inline-flex items-center gap-2 self-start text-sm font-semibold text-brand-ochre">
          {viewLabel}
          <ArrowRight size={16} />
        </span>
      </div>
    </motion.article>
  );
}
