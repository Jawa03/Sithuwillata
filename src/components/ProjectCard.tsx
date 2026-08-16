import { motion } from "framer-motion";
import type { Project } from "../content";
import { MapPin, ArrowRight } from "./icons";

/*
 * Status is carried by a small coloured dot inside one consistent white
 * chip, rather than by three differently-coloured pills. The chip stays
 * legible on any photograph, and the palette stays monochrome plus accent.
 */
export const TAG_DOT: Record<string, string> = {
  Ongoing: "bg-brand-yellow",
  Completed: "bg-brand-charcoal",
  Upcoming: "bg-brand-charcoal/30",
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
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-charcoal/5 bg-white shadow-card transition-shadow duration-500 hover:shadow-lift"
    >
      <div className="relative aspect-[16/11] overflow-hidden bg-brand-cream-deep">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="status-chip absolute left-4 top-4">
          <span
            aria-hidden="true"
            className={`status-dot ${TAG_DOT[project.tag] ?? "bg-brand-charcoal/30"}`}
          />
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
        <p className="mt-2.5 flex-1 text-pretty text-sm leading-relaxed text-brand-charcoal/80">
          {project.text}
        </p>
        {onOpen && (
          <button
            onClick={onOpen}
            className="link-arrow mt-5 inline-flex items-center gap-2 self-start rounded-full text-sm font-semibold text-brand-ochre transition-all duration-300"
          >
            {cta}
            <ArrowRight size={16} />
          </button>
        )}
      </div>
    </motion.article>
  );
}
