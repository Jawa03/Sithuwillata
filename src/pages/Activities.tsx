import PageHeader from "../components/PageHeader";
import DonateBanner from "../components/DonateBanner";
import GallerySection from "../components/GallerySection";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { ImageReveal } from "../components/Motion";
import { useLanguage } from "../i18n";
import { useContent } from "../content";
import { MapPin } from "../components/icons";

/**
 * Activities: the routine work that repeats every term. Laid out as a
 * numbered sequence of photo-and-text rows that alternate sides, rather
 * than a filterable card grid, because none of it is "ongoing" or
 * "upcoming": it simply happens, again and again.
 */
export default function Activities() {
  const { t } = useLanguage();
  const a = t.pages.activities;
  const { activities } = useContent();

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrows.pages.activities}
        title={a.title}
        accent={a.accent}
        subtitle={a.subtitle}
        image="/images/prep/prep-pettah-street-cropped.jpg"
      >
        <a href="#gallery" className="btn-ghost-light px-8 py-4 text-base focus-visible:ring-offset-brand-ink">
          {a.galleryCta}
        </a>
      </PageHeader>

      <section className="bg-white section">
        <div className="container-x">
          <SectionHeading eyebrow={t.eyebrows.activities} title={a.sectionTitle} intro={a.sectionIntro} align="left" />

          <ol className="mt-16 space-y-16 sm:space-y-24">
            {activities.map((activity, i) => {
              const flip = i % 2 === 1;
              return (
                <li
                  key={`${activity.title}-${i}`}
                  className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
                >
                  <ImageReveal
                    className={`aspect-[4/3] overflow-hidden rounded-[2rem] bg-brand-cream-deep ${flip ? "lg:order-2" : ""}`}
                  >
                    <img
                      src={activity.image}
                      alt={activity.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </ImageReveal>
                  <Reveal direction={flip ? "right" : "left"} className={flip ? "lg:order-1" : ""}>
                    <span className="font-display text-6xl font-semibold leading-none text-brand-yellow-deep/40 sm:text-7xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="h-display mt-4 text-[clamp(1.6rem,2.6vw,2.25rem)] text-brand-charcoal">
                      {activity.title}
                    </h3>
                    <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-ochre">
                      <MapPin size={14} />
                      {activity.place}
                    </p>
                    <p className="mt-5 max-w-md text-pretty text-body-lg text-brand-charcoal/80">
                      {activity.text}
                    </p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <GallerySection />

      <DonateBanner image="/images/prep/prep-shopping.jpg" />
    </>
  );
}
