import Reveal, { RevealGroup, RevealItem } from "./Reveal";
import Counter from "./Counter";
import { useLanguage } from "../i18n";
import { useContent } from "../content";

/**
 * Trust section directly below the hero: animated impact counters plus a
 * quiet marquee of the people who make it possible. Establishes credibility
 * before we ask for anything.
 */
export default function TrustBand() {
  const { t } = useLanguage();
  const { stats } = useContent();
  const supporters = t.supportedBy.supporters;

  return (
    <section className="bg-brand-cream pt-16 sm:pt-24">
      <div className="container-x">
        <RevealGroup className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat, i) => (
            <RevealItem key={`${stat.label}-${i}`}>
              <div className="text-center md:text-left">
                <p className="font-display text-4xl font-bold tracking-tight text-brand-charcoal sm:text-5xl">
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    className="text-brand-charcoal"
                  />
                </p>
                <div className="mx-auto mt-3 h-0.5 w-8 rounded-full bg-brand-yellow md:mx-0" />
                <p className="mt-3 text-sm font-medium leading-snug text-brand-charcoal/60">
                  {stat.label}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      {/* Supporter marquee */}
      <div className="mt-16 border-y border-brand-charcoal/8 bg-white py-10 sm:mt-24">
        <div className="container-x">
          <Reveal>
            <p className="text-center text-xs font-semibold uppercase tracking-[0.28em] text-brand-charcoal/40">
              {t.supportedBy.heading}
            </p>
          </Reveal>
          <div className="group relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
              {[...supporters, ...supporters].map((name, i) => (
                <div
                  key={`${name}-${i}`}
                  className="flex h-14 min-w-[190px] items-center justify-center gap-3 rounded-2xl border border-brand-charcoal/8 bg-brand-cream px-7"
                >
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand-yellow" />
                  <span className="whitespace-nowrap text-sm font-semibold text-brand-charcoal/70">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
