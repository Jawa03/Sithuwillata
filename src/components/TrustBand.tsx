import Reveal, { RevealGroup, RevealItem } from "./Reveal";
import Counter from "./Counter";
import { useLanguage } from "../i18n";
import { useContent } from "../content";

/**
 * Directly below the hero: the brand belief as a single, centred statement
 * (echoing the brand deck), followed by a quiet row of impact counters.
 * Establishes what we stand for — and the trust to back it — before we
 * ask for anything.
 */
export default function TrustBand() {
  const { t } = useLanguage();
  const { stats } = useContent();
  const b = t.belief;

  return (
    <section className="bg-brand-cream section">
      <div className="container-x">
        {/* Belief statement */}
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">{b.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 h-display text-statement text-brand-charcoal">
              {b.statement}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-body-lg text-brand-charcoal/70">
              {b.support}
            </p>
          </Reveal>
        </div>

        {/* Impact counters — quiet, spacious */}
        <RevealGroup className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 sm:mt-20 md:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat, i) => (
            <RevealItem
              key={`${stat.label}-${i}`}
              className={
                // Keep an odd final stat centred instead of orphaned left.
                i === stats.length - 1 && stats.length % 2 === 1
                  ? "col-span-2 md:col-span-1"
                  : ""
              }
            >
              <div className="text-center md:text-left">
                <p className="font-display text-3xl font-semibold tracking-tight text-brand-charcoal sm:text-4xl">
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    className="text-brand-charcoal"
                  />
                </p>
                <p className="mt-3 text-sm font-medium leading-snug text-brand-charcoal/60">
                  {stat.label}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
