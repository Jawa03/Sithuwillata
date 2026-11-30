import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import DonateBanner from "../components/DonateBanner";
import DiaryCard from "../components/DiaryCard";
import Reveal from "../components/Reveal";
import { renderRich, useLanguage } from "../i18n";
import { entrySlug, useContent, useContentLoaded } from "../content";
import { ArrowRight } from "../components/icons";

const SITE_TITLE = "Sithuwillata Athwelak";

export default function DiaryEntryPage() {
  const { t } = useLanguage();
  const d = t.pages.diary;
  const { slug = "" } = useParams();
  const { diary } = useContent();
  const loaded = useContentLoaded();
  const index = diary.findIndex((e) => entrySlug(e) === slug);
  const entry = index >= 0 ? diary[index] : null;

  useEffect(() => {
    if (!entry) return;
    const previous = document.title;
    document.title = `${entry.title} | ${SITE_TITLE}`;
    return () => {
      document.title = previous;
    };
  }, [entry]);

  if (!entry) {
    // Entries added in the dashboard arrive with the CMS fetch; wait for it
    // before saying the entry doesn't exist.
    if (!loaded) return <div className="min-h-[100svh] bg-brand-ink" />;
    return (
      <>
        <PageHeader
          eyebrow={t.eyebrows.pages.diary}
          title={d.notFound}
          image="/images/prep/prep-wrapping-parcels.jpg"
        >
          <Link to="/diary" className="btn-primary px-8 py-4 text-base focus-visible:ring-offset-brand-ink">
            {d.back}
            <ArrowRight />
          </Link>
        </PageHeader>
      </>
    );
  }

  const paragraphs = entry.body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const others = diary.filter((_, i) => i !== index).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={[t.eyebrows.pages.diary, entry.date].filter(Boolean).join(" · ")}
        title={entry.title}
        subtitle={entry.excerpt}
        image={entry.cover || "/images/prep/prep-wrapping-parcels.jpg"}
      />

      <section className="bg-white section">
        <div className="container-x">
          <article className="mx-auto max-w-2xl">
            <Reveal>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-charcoal/10 pb-6">
                <Link to="/diary" className="link-underline text-sm font-semibold text-brand-ochre">
                  {d.back}
                </Link>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-charcoal/60">
                  {[entry.author, entry.date].filter(Boolean).join(" · ")}
                </p>
              </div>
            </Reveal>

            <div className="mt-10 space-y-6">
              {paragraphs.map((p, i) => (
                <Reveal key={i} delay={i === 0 ? 0.05 : 0}>
                  <p
                    className={`whitespace-pre-line text-pretty text-[1.125rem] leading-[1.8] text-brand-charcoal/85 ${
                      i === 0
                        ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[4.2rem] first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-brand-yellow-deep"
                        : ""
                    }`}
                  >
                    {renderRich(p)}
                  </p>
                </Reveal>
              ))}
            </div>
          </article>
        </div>
      </section>

      {others.length > 0 && (
        <section className="bg-brand-cream section">
          <div className="container-x">
            <Reveal>
              <p className="eyebrow mb-8">{d.next}</p>
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {others.map((other, i) => (
                <Reveal key={`${other.slug}-${i}`} delay={i * 0.08} className="h-full">
                  <DiaryCard entry={other} readLabel={d.read} delay={i * 0.08} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <DonateBanner image={entry.cover || undefined} />
    </>
  );
}
