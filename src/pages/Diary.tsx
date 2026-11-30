import PageHeader from "../components/PageHeader";
import DonateBanner from "../components/DonateBanner";
import DiaryCard from "../components/DiaryCard";
import Reveal from "../components/Reveal";
import { useLanguage } from "../i18n";
import { useContent } from "../content";

/** The diary index: the newest entry set wide, earlier ones in a grid. */
export default function Diary() {
  const { t } = useLanguage();
  const d = t.pages.diary;
  const { diary } = useContent();
  const [latest, ...earlier] = diary;

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrows.pages.diary}
        title={d.title}
        accent={d.accent}
        subtitle={d.subtitle}
        image="/images/prep/prep-wrapping-parcels.jpg"
      />

      <section className="bg-white section">
        <div className="container-x">
          {!latest ? (
            <div className="mx-auto max-w-md rounded-3xl border border-dashed border-brand-charcoal/15 bg-brand-cream/60 px-8 py-16 text-center">
              <p className="font-display text-xl font-semibold text-brand-charcoal">{d.empty}</p>
            </div>
          ) : (
            <>
              <Reveal>
                <p className="eyebrow mb-8">{d.latest}</p>
              </Reveal>
              <Reveal>
                <DiaryCard entry={latest} readLabel={d.read} feature />
              </Reveal>

              {earlier.length > 0 && (
                <>
                  <Reveal>
                    <p className="eyebrow mb-8 mt-20">{d.more}</p>
                  </Reveal>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                    {earlier.map((entry, i) => (
                      <Reveal key={`${entry.slug}-${i}`} delay={(i % 3) * 0.08} className="h-full">
                        <DiaryCard entry={entry} readLabel={d.read} delay={(i % 3) * 0.08} />
                      </Reveal>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </section>

      <DonateBanner image="/images/prep/prep-shopping.jpg" />
    </>
  );
}
