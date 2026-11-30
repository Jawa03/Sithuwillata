import Reveal, { RevealGroup, RevealItem } from "./Reveal";
import Counter from "./Counter";
import { useLanguage } from "../i18n";
import { useContent } from "../content";

/**
 * Directly below the hero: the brand belief as an editorial split (statement
 * left, the reasoning right), then the impact counters on one hairline-ruled
 * panel. Establishes what we stand for, and the proof behind it, before we
 * ask for anything.
 */
export default function TrustBand() {
  const { t } = useLanguage();
  const { stats } = useContent();
  const b = t.belief;
  const oddCount = stats.length % 2 === 1;

  return (
    <section className="bg-brand-cream pb-4 pt-20 sm:pb-6 sm:pt-28">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">{t.eyebrows.belief}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h-display text-statement mt-5 text-brand-charcoal">
                {b.statement}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="text-pretty text-body-lg text-brand-charcoal/80 lg:border-l lg:border-brand-yellow-deep/40 lg:pl-8">
              {b.support}
            </p>
          </Reveal>
        </div>

        {/* Impact counters: one panel, hairline dividers between figures */}
        <RevealGroup className="mt-14 overflow-hidden rounded-3xl border border-brand-charcoal/10 bg-brand-charcoal/10 shadow-card sm:mt-16">
          <div className="grid grid-cols-2 gap-px lg:grid-cols-5">
            {stats.map((stat, i) => (
              <RevealItem
                key={`${stat.label}-${i}`}
                className={`bg-white ${
                  // Keep an odd final stat full-width instead of orphaned.
                  oddCount && i === stats.length - 1 ? "col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-charcoal/60">
                    {stat.label}
                  </p>
                  <p className="font-display text-4xl font-semibold tracking-tight text-brand-charcoal sm:text-5xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                </div>
              </RevealItem>
            ))}
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
