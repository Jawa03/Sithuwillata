import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Reveal, { RevealGroup, RevealItem } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../i18n";
import { Heart, Hand, Users, ArrowRight } from "./icons";

const CARD_META = [
  { id: "donate", href: "/#contact", Icon: Heart, accent: "from-brand-yellow/25" },
  { id: "volunteer", href: "/#contact", Icon: Hand, accent: "from-emerald-500/20" },
  { id: "partner", href: "/#contact", Icon: Users, accent: "from-brand-charcoal/15" },
];

export default function PartnerWithUs() {
  const { t } = useLanguage();
  const CARDS = CARD_META.map((meta, i) => ({ ...meta, ...t.partner.cards[i] }));

  return (
    <section id="partner" className="scroll-mt-24 bg-white py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.partner.eyebrow}
          title={t.partner.heading}
          intro={t.partner.intro}
        />

        <RevealGroup className="mt-16 grid gap-6 md:grid-cols-3 lg:mt-20 lg:gap-7">
          {CARDS.map((card) => (
            <RevealItem key={card.id} className="h-full">
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-brand-charcoal/8 bg-brand-cream p-8 transition-shadow duration-500 hover:shadow-lift lg:p-9"
              >
                {/* soft radial accent that warms on hover */}
                <div
                  className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${card.accent} to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                />
                <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-yellow text-brand-ink shadow-glow transition-transform duration-500 ease-out-expo group-hover:-rotate-6">
                  <card.Icon size={28} />
                </span>
                <h3 className="relative mt-7 font-display text-3xl font-semibold tracking-tight text-brand-charcoal">
                  {card.title}
                </h3>
                <p className="relative mt-3 flex-1 text-pretty text-[15px] leading-relaxed text-brand-charcoal/70">
                  {card.text}
                </p>
                <Link
                  to={card.href}
                  className="relative mt-7 inline-flex items-center gap-2 self-start rounded-full text-sm font-semibold text-brand-charcoal transition-all duration-300 group-hover:gap-3 group-hover:text-brand-ochre"
                >
                  {card.cta}
                  <ArrowRight size={16} />
                </Link>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col items-center justify-center gap-4 rounded-[2rem] bg-brand-charcoal px-8 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="max-w-lg text-lg font-medium text-white/90">
              {t.nav.megaTagline}
            </p>
            <Link to="/#partner" className="btn-primary shrink-0">
              {t.nav.donateNow}
              <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
