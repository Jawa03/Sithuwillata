import PageHeader from "../components/PageHeader";
import DonateBanner from "../components/DonateBanner";
import InitiativeCard from "../components/InitiativeCard";
import ProjectTile from "../components/ProjectTile";
import PhotoCollage from "../components/PhotoCollage";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { useReferPopup } from "../components/ReferPopup";
import { useLanguage } from "../i18n";
import { useContent } from "../content";
import { ArrowRight } from "../components/icons";

/**
 * Projects: numbered projects and seminar series, each with its own page.
 * Numbered projects show as a grid, seminar series below; unticked items
 * stay hidden. The next project is teased at the top.
 */
// Real photos from the team's own work, shown at section level only; they
// are never presented as photos of a specific numbered project.
const COLLAGE = [
  { src: "/images/projects/seminar-01/students-at-work.jpg", alt: "Students working through handouts at Seminar Series 01" },
  { src: "/images/prep/prep-packing-green.jpg", alt: "Kits wrapped in yellow on the hall floor" },
  { src: "/images/projects/seminar-01/whiteboard-session.jpg", alt: "A speaker at the whiteboard during Seminar Series 01" },
] as const;

export default function Projects() {
  const { t } = useLanguage();
  const p = t.pages.projects;
  const { initiatives } = useContent();
  const openRefer = useReferPopup();
  const published = initiatives.filter((item) => item.published);
  // Numbered projects stand on their own; seminar series follow separately.
  const projects = published.filter((item) => item.kind !== "Seminar Series");
  const seminars = published.filter((item) => item.kind === "Seminar Series");

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrows.pages.projects}
        title={p.title}
        accent={p.accent}
        subtitle={p.subtitle}
        image="/images/projects/seminar-01/hall-wide.jpg"
      />

      {/* The next project, ahead of the archive */}
      <section className="bg-brand-cream pt-20 sm:pt-28">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-brand-yellow px-7 py-10 text-brand-ink shadow-glow sm:px-12 sm:py-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 animate-drift rounded-full bg-white/25 blur-3xl"
              />
              <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink/70">{p.next.eyebrow}</p>
                  <h2 className="h-display mt-3 text-[clamp(1.75rem,3.2vw,2.6rem)]">{p.next.title}</h2>
                  <p className="mt-3 text-pretty text-body-lg text-brand-ink/80">{p.next.body}</p>
                </div>
                <button onClick={openRefer} className="btn shrink-0 bg-brand-ink text-white hover:bg-brand-charcoal-deep focus-visible:ring-offset-brand-yellow">
                  {p.next.cta}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="bg-brand-cream section">
          <div className="container-x">
            <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
              <div>
                <SectionHeading eyebrow={t.eyebrows.projects} title={p.listTitle} intro={p.listIntro} align="left" />
                <Reveal delay={0.15}>
                  <dl className="mt-10 flex gap-10 border-t border-brand-charcoal/10 pt-8">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-charcoal/60">{p.countProjects}</dt>
                      <dd className="mt-2 font-display text-4xl font-semibold text-brand-charcoal">
                        {String(projects.length).padStart(2, "0")}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-charcoal/60">{p.countSeminars}</dt>
                      <dd className="mt-2 font-display text-4xl font-semibold text-brand-charcoal">
                        {String(seminars.length).padStart(2, "0")}
                      </dd>
                    </div>
                  </dl>
                </Reveal>
              </div>
              <PhotoCollage photos={COLLAGE} caption={p.collageCaption} />
            </div>

            {/* Bento: the first project runs wide, the rest fill in beside and below */}
            <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {projects.map((item, i) => (
                <Reveal
                  key={`${item.slug}-${i}`}
                  delay={(i % 3) * 0.08}
                  className={`h-full ${i === 0 ? "sm:col-span-2" : ""}`}
                >
                  <ProjectTile item={item} viewLabel={p.view} pendingLabel={p.pending} featured={i === 0} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {seminars.length > 0 && (
        <section id="seminars" className="scroll-mt-24 bg-white section">
          <div className="container-x">
            <SectionHeading eyebrow="Seminar series" title={p.seminarsTitle} intro={p.seminarsIntro} align="left" />
            <div className="mt-14 space-y-8">
              {seminars.map((item, i) => (
                <Reveal key={`${item.slug}-${i}`}>
                  <InitiativeCard item={item} viewLabel={p.view} flip={i % 2 === 1} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <DonateBanner image="/images/projects/seminar-01/volunteer-team.jpg" />
    </>
  );
}
