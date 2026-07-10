import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useLanguage, renderRich } from "../i18n";
import { ArrowRight } from "./icons";

/**
 * Vision & Mission — two calm statement cards straight from the brand
 * articulation: a soft blush panel and a deep maroon panel, no imagery,
 * letting the words carry the weight.
 */
const CARD_META = [
  { id: "vision", href: "/about", theme: "blush" as const },
  { id: "mission", href: "/#partner", theme: "maroon" as const },
];

export default function ImpactModel() {
  const { t } = useLanguage();
  const CARDS = CARD_META.map((meta, i) => ({ ...meta, ...t.impactModel.cards[i] }));
  return (
    <section id="vision-mission" className="scroll-mt-24 bg-white section">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.impactModel.eyebrow}
          title={t.impactModel.heading}
          align="left"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-7">
          {CARDS.map((card, i) => {
            const isMaroon = card.theme === "maroon";
            return (
              <Reveal key={card.id} delay={i * 0.08} className="h-full">
                <div
                  className={`flex h-full min-h-[360px] flex-col justify-between rounded-[2rem] p-9 sm:p-11 ${
                    isMaroon
                      ? "bg-brand-maroon"
                      : "border border-brand-maroon/10 bg-brand-blush"
                  }`}
                >
                  <span
                    className={`text-xs font-semibold uppercase tracking-[0.24em] ${
                      isMaroon ? "text-brand-cream/70" : "text-brand-maroon/60"
                    }`}
                  >
                    {card.label}
                  </span>
                  <div className="mt-10">
                    <p
                      className={`h-display text-2xl sm:text-3xl ${
                        isMaroon ? "text-brand-cream" : "text-brand-maroon"
                      }`}
                    >
                      {renderRich(card.text)}
                    </p>
                    <Link
                      to={card.href}
                      className={`mt-9 inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3 ${
                        isMaroon ? "text-brand-cream" : "text-brand-maroon"
                      }`}
                    >
                      {card.cta}
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
