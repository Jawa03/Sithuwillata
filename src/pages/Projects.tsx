import { useMemo, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import ProjectCard, { TAG_DOT } from "../components/ProjectCard";
import DonateBanner from "../components/DonateBanner";
import { useLanguage } from "../i18n";
import { useContent, type Project } from "../content";
import { useDonateModal } from "../components/DonateModal";
import { MapPin, Close, ArrowRight } from "../components/icons";

const FILTERS = ["All", "Ongoing", "Completed", "Upcoming"] as const;
type Filter = (typeof FILTERS)[number];

export default function Projects() {
  const { t } = useLanguage();
  const { projects } = useContent();
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.tag === filter),
    [projects, filter]
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: projects.length };
    for (const f of FILTERS.slice(1)) {
      c[f] = projects.filter((p) => p.tag === f).length;
    }
    return c;
  }, [projects]);

  return (
    <>
      <PageHeader
        title={t.pages.projects.title}
        subtitle={t.pages.projects.subtitle}
        image="/images/prep/prep-rural-handover-new.jpg"
      />

      <section className="bg-white section-tight">
        <div className="container-x">
          {/* Filter bar: one track, one sliding thumb, counts as real badges */}
          <div className="mb-12 -mx-6 overflow-x-auto px-6 no-scrollbar sm:mx-0 sm:px-0">
            <div
              className="segmented"
              role="tablist"
              aria-label="Filter projects by status"
            >
              {FILTERS.map((f) => {
                const isActive = filter === f;
                return (
                  <button
                    key={f}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(f)}
                    className={`segmented-item ${
                      isActive
                        ? "text-white"
                        : "text-brand-charcoal/80 hover:text-brand-charcoal"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="filter-thumb"
                        className="absolute inset-0 -z-10 rounded-full bg-brand-charcoal"
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                    {f}
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums transition-colors duration-300 ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-brand-charcoal/[0.07] text-brand-charcoal/80"
                      }`}
                    >
                      {counts[f] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mx-auto max-w-md rounded-3xl border border-dashed border-brand-charcoal/15 bg-brand-cream/60 px-8 py-16 text-center">
              <p className="font-display text-xl font-semibold text-brand-charcoal">
                Nothing here just yet
              </p>
              <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/80">
                No {filter.toLowerCase()} projects right now. Try another filter
                or check back soon.
              </p>
            </div>
          ) : (
            <motion.div
              layout
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  <motion.div
                    key={`${p.title}-${i}`}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full"
                  >
                    <ProjectCard
                      project={p}
                      cta={t.homeProjects.view}
                      onOpen={() => setActive(p)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      <DonateBanner image="/images/prep/prep-packing-green.jpg" />

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </>
  );
}

/* ------------------------------- detail modal ------------------------------ */
function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const openDonateModal = useDonateModal();

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-brand-ink/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-hidden rounded-t-[2rem] bg-white shadow-lift sm:rounded-[2rem]"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-brand-charcoal shadow-soft backdrop-blur transition-colors hover:bg-white"
            >
              <Close size={20} />
            </button>
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/50 to-transparent" />
              <span className="status-chip absolute left-5 top-5">
                <span
                  aria-hidden="true"
                  className={`status-dot ${TAG_DOT[project.tag] ?? "bg-brand-charcoal/30"}`}
                />
                {project.tag}
              </span>
            </div>
            <div className="max-h-[45vh] overflow-y-auto p-7 sm:p-9">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-ochre">
                <MapPin size={14} />
                {project.place}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-brand-charcoal">
                {project.title}
              </h2>
              <p className="mt-4 text-pretty text-[15px] leading-relaxed text-brand-charcoal/75">
                {project.text}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  className="btn-primary"
                  onClick={() => {
                    onClose();
                    openDonateModal();
                  }}
                >
                  Support this work
                  <ArrowRight size={16} />
                </button>
                <Link to="/#partner" className="btn-light" onClick={onClose}>
                  Volunteer
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
