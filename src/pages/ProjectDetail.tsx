import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import DonateBanner from "../components/DonateBanner";
import GallerySection from "../components/GallerySection";
import InitiativeCard from "../components/InitiativeCard";
import Reveal from "../components/Reveal";
import { renderRich, useLanguage } from "../i18n";
import { initiativeHasContent, initiativeLabel, initiativeSlug, useContent, useContentLoaded } from "../content";
import { ArrowRight } from "../components/icons";

const SITE_TITLE = "Sithuwillata Athwelak";

export default function ProjectDetail() {
  const { t } = useLanguage();
  const p = t.pages.projects;
  const { slug = "" } = useParams();
  const { initiatives } = useContent();
  const loaded = useContentLoaded();
  // Only items with photos or words have a page to visit.
  const published = initiatives.filter((item) => item.published && initiativeHasContent(item));
  const index = published.findIndex((item) => initiativeSlug(item) === slug);
  const item = index >= 0 ? published[index] : null;

  useEffect(() => {
    if (!item) return;
    const previous = document.title;
    document.title = `${initiativeLabel(item)} | ${SITE_TITLE}`;
    return () => {
      document.title = previous;
    };
  }, [item]);

  if (!item) {
    // Projects added in the dashboard arrive with the CMS fetch; wait for it.
    if (!loaded) return <div className="min-h-[100svh] bg-brand-ink" />;
    return (
      <PageHeader eyebrow={t.eyebrows.pages.projects} title={p.notFound} image="/images/projects/seminar-01/hall-wide.jpg">
        <Link to="/projects" className="btn-primary px-8 py-4 text-base focus-visible:ring-offset-brand-ink">
          {p.back}
          <ArrowRight />
        </Link>
      </PageHeader>
    );
  }

  const paragraphs = item.body.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
  const others = published.filter((_, i) => i !== index).slice(0, 2);

  return (
    <>
      <PageHeader
        eyebrow={[initiativeLabel(item), item.date].filter(Boolean).join(" · ")}
        title={item.title || initiativeLabel(item)}
        subtitle={item.summary}
        image={item.cover || "/images/projects/seminar-01/hall-wide.jpg"}
      />

      <section className="bg-white section">
        <div className="container-x">
          <article className="mx-auto max-w-2xl">
            <Reveal>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-charcoal/10 pb-6">
                <Link to="/projects" className="link-underline text-sm font-semibold text-brand-ochre">
                  {p.back}
                </Link>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-charcoal/60">
                  {[item.place, item.date].filter(Boolean).join(" · ")}
                </p>
              </div>
            </Reveal>
            <div className="mt-10 space-y-6">
              {paragraphs.map((para, i) => (
                <Reveal key={i}>
                  <p className="whitespace-pre-line text-pretty text-[1.125rem] leading-[1.8] text-brand-charcoal/85">
                    {renderRich(para)}
                  </p>
                </Reveal>
              ))}
            </div>
          </article>
        </div>
      </section>

      {item.photos.length > 0 && (
        <GallerySection
          id="photos"
          eyebrow={initiativeLabel(item)}
          title={p.photos}
          images={item.photos.map((src) => ({ src, caption: "" }))}
        />
      )}

      {others.length > 0 && (
        <section className="bg-white section">
          <div className="container-x">
            <Reveal>
              <p className="eyebrow mb-8">{p.more}</p>
            </Reveal>
            <div className="space-y-8">
              {others.map((other, i) => (
                <Reveal key={`${other.slug}-${i}`}>
                  <InitiativeCard item={other} viewLabel={p.view} flip={i % 2 === 1} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <DonateBanner image={item.cover || undefined} />
    </>
  );
}
