import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { RevealGroup, RevealItem } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../i18n";
import { useDonateModal } from "./DonateModal";
import { Heart, Hand, Users, ArrowRight } from "./icons";

const CARD_META = [
  { id: "donate", href: "/#contact", Icon: Heart },
  { id: "volunteer", href: "/volunteer", Icon: Hand },
  { id: "partner", href: "/#contact", Icon: Users },
];

export default function PartnerWithUs() {
  const { t } = useLanguage();
  const openDonateModal = useDonateModal();
  const CARDS = CARD_META.map((meta, i) => ({ ...meta, ...t.partner.cards[i] }));

  return (
    <section id="partner" className="scroll-mt-24 bg-white section">
      <div className="container-x">
        <SectionHeading
          title={t.partner.heading}
          intro={t.partner.intro}
          align="left"
        />

        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-7">
          {CARDS.map((card) => (
            <RevealItem key={card.id} className="h-full">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-brand-charcoal/10 bg-brand-cream-deep p-8 transition-shadow duration-500 hover:shadow-lift lg:p-9"
              >
                <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-yellow text-brand-ink">
                  <card.Icon size={28} />
                </span>
                <h3 className="relative mt-7 font-display text-2xl font-semibold tracking-tight text-brand-charcoal">
                  {card.title}
                </h3>
                <p className="relative mt-3 flex-1 text-pretty text-[15px] leading-relaxed text-brand-charcoal/80">
                  {card.text}
                </p>
                {card.id === "donate" ? (
                  <button
                    onClick={openDonateModal}
                    className="link-arrow relative mt-7 inline-flex items-center gap-2 self-start rounded-full text-sm font-semibold text-brand-ochre transition-all duration-300"
                  >
                    {card.cta}
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <Link
                    to={card.href}
                    className="link-arrow relative mt-7 inline-flex items-center gap-2 self-start rounded-full text-sm font-semibold text-brand-ochre transition-all duration-300"
                  >
                    {card.cta}
                    <ArrowRight size={16} />
                  </Link>
                )}
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
