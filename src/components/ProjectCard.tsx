import { motion } from "framer-motion";
import type { Project } from "../content";
import { MapPin, ArrowRight } from "./icons";

// Solid chips so the label stays legible on top of any photo.
export const TAG_STYLES: Record<string, string> = {
  Ongoing: "bg-brand-yellow text-brand-ink",
  Completed: "bg-emerald-600 text-white",
  Upcoming: "bg-white text-brand-charcoal",
};

/**
 * Premium project card: large photography, floating status badge,
 * hover zoom + lift, location line, and a reveal-on-hover CTA.
 */
export default function ProjectCard({
  project,
  onOpen,
  cta = "View project",
}: {
  project: Project;
  onOpen?: () => void;
  cta?: string;
}) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-brand-charcoal/5 bg-white shadow-card transition-shadow duration-500 hover:shadow-lift"
    >
      <div className="relative aspect-[16/11] overflow-hidden bg-brand-cream-deep">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal-deep/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span
          className={`absolute left-4 top-4 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-soft ${
            TAG_STYLES[project.tag] ?? "bg-white text-brand-charcoal"
          }`}
        >
          {project.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-ochre">
          <MapPin size={14} />
          {project.place}
        </p>
        <h3 className="mt-3 text-balance font-display text-xl font-semibold leading-snug text-brand-charcoal">
          {project.title}
        </h3>
        <p className="mt-2.5 flex-1 text-pretty text-sm leading-relaxed text-brand-charcoal/70">
          {project.text}
        </p>
        {onOpen && (
          <button
            onClick={onOpen}
            className="mt-5 inline-flex items-center gap-2 self-start rounded-full text-sm font-semibold text-brand-charcoal transition-all duration-300 hover:gap-3 hover:text-brand-ochre"
          >
            {cta}
            <ArrowRight size={16} />
          </button>
        )}
      </div>
    </motion.article>
  );
}
