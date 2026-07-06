import { Link } from "react-router-dom";
import Reveal, { RevealGroup, RevealItem } from "./Reveal";
import ProjectCard from "./ProjectCard";
import { useLanguage } from "../i18n";
import { useContent } from "../content";
import { ArrowRight } from "./icons";

/** Featured projects preview on the home page — first three, then a link out. */
export default function FeaturedProjects() {
  const { t } = useLanguage();
  const { projects } = useContent();
  const p = t.homeProjects;
  const featured = projects.slice(0, 3);

  if (featured.length === 0) return null;

  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <Reveal>
              <span className="eyebrow">{p.eyebrow}</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 h-display text-section text-brand-charcoal">
                {p.title}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-brand-charcoal/70">
                {p.intro}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Link
              to="/projects"
              className="btn-light shrink-0"
            >
              {p.cta}
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {featured.map((project, i) => (
            <RevealItem key={`${project.title}-${i}`} className="h-full">
              <ProjectCard project={project} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
