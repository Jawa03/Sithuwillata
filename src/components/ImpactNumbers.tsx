import Reveal, { RevealGroup, RevealItem } from "./Reveal";
import Counter from "./Counter";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../i18n";
import { useContent } from "../content";

/**
 * Impact metrics — a large featured lead figure paired with a supporting
 * grid of photo-backed stat tiles. Numbers count up on scroll.
 */
export default function ImpactNumbers() {
  const { t } = useLanguage();
  const { stats } = useContent();
  const [lead, ...rest] = stats;

  return (
    <section id="impact" className="scroll-mt-24 bg-white section">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.impactNumbers.eyebrow}
          title={t.impactNumbers.heading}
          align="left"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_1.4fr] lg:gap-6">
          {/* Lead metric */}
          {lead && (
            <Reveal>
              <div className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-[2rem] wash-dark p-8 sm:p-10">
                <img
                  src={lead.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-20 transition-transform duration-700 ease-out-expo group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/60 to-transparent" />
                <p className="relative text-sm font-semibold uppercase tracking-[0.16em] text-brand-cream/80">
                  {lead.label}
                </p>
                <p className="relative font-display text-5xl font-semibold tracking-tight text-brand-yellow sm:text-6xl">
                  <Counter value={lead.value} suffix={lead.suffix} />
                </p>
              </div>
            </Reveal>
          )}

          {/* Supporting metrics grid */}
          <RevealGroup className="grid grid-cols-2 gap-5 sm:gap-6">
            {rest.map((stat) => (
              <RevealItem key={stat.label} className="h-full">
                <div className="group relative flex h-full min-h-[130px] flex-col justify-between overflow-hidden rounded-3xl border border-brand-charcoal/5 bg-brand-cream p-6 shadow-soft sm:p-7">
                  <p className="font-display text-3xl font-semibold tracking-tight text-brand-charcoal sm:text-4xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-sm font-medium leading-snug text-brand-charcoal/60">
                    {stat.label}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
