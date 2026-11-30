import { motion } from "framer-motion";
import type { Activity } from "../content";
import { MapPin } from "./icons";
import { ImageReveal } from "./Motion";

/**
 * Activity card for the home preview: photo, place, title, one line of
 * what happens. No status badge, since activities repeat every term.
 */
export default function ActivityCard({ activity, number }: { activity: Activity; number: number }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-brand-charcoal/[0.06] bg-white shadow-card transition-shadow duration-500 hover:shadow-lift"
    >
      <ImageReveal className="m-2 mb-0 aspect-[4/3] overflow-hidden rounded-[1.35rem] bg-brand-cream-deep">
        <img
          src={activity.image}
          alt={activity.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-yellow font-display text-sm font-semibold text-brand-ink">
          {String(number).padStart(2, "0")}
        </span>
      </ImageReveal>
      <div className="flex flex-1 flex-col p-6 pt-5 sm:p-7 sm:pt-6">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-ochre">
          <MapPin size={14} />
          {activity.place}
        </p>
        <h3 className="mt-3 text-balance font-display text-[1.4rem] font-semibold leading-snug tracking-tight text-brand-charcoal">
          {activity.title}
        </h3>
        <p className="mt-2.5 flex-1 text-pretty text-sm leading-relaxed text-brand-charcoal/80">
          {activity.text}
        </p>
      </div>
    </motion.article>
  );
}
