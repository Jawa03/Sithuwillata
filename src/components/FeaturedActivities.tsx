import { Link } from "react-router-dom";
import Reveal, { RevealGroup, RevealItem } from "./Reveal";
import ActivityCard from "./ActivityCard";
import { useLanguage } from "../i18n";
import { useContent } from "../content";
import { ArrowRight } from "./icons";

/** Activities preview on the home page: first three, then a link out. */
export default function FeaturedActivities() {
  const { t } = useLanguage();
  const { activities } = useContent();
  const p = t.homeProjects;
  const featured = activities.slice(0, 3);

  if (featured.length === 0) return null;

  return (
    <section className="bg-white section">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <Reveal>
              <p className="eyebrow">{t.eyebrows.activities}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h-display text-section mt-5 text-brand-charcoal">{p.title}</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-pretty text-body-lg text-brand-charcoal/80">{p.intro}</p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Link to="/activities" className="btn-light shrink-0">
              {p.cta}
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {featured.map((activity, i) => (
            <RevealItem key={`${activity.title}-${i}`} className="h-full">
              <ActivityCard activity={activity} number={i + 1} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
