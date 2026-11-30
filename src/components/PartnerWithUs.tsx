import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { RevealGroup, RevealItem } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../i18n";
import { useDonateModal } from "./DonateModal";
import { Heart, Hand, Users, ArrowRight } from "./icons";

/*
 * Three ways in, each with its own surface so the order of importance reads
 * at a glance: donating is the solid yellow ask, volunteering the deep
 * charcoal panel, partnering the quiet white card.
 */
const CARD_META = [
  { id: "donate", href: "/#contact", Icon: Heart, theme: "yellow" },
  { id: "volunteer", href: "/volunteer", Icon: Hand, theme: "dark" },
  { id: "partner", href: "/#contact", Icon: Users, theme: "light" },
] as const;

const THEME = {
  yellow: {
    card: "bg-brand-yellow text-brand-ink shadow-glow",
    icon: "bg-brand-ink/10 text-brand-ink",
    num: "text-brand-ink/35",
    body: "text-brand-ink/80",
    cta: "btn bg-brand-ink text-white hover:bg-brand-charcoal-deep focus-visible:ring-offset-brand-yellow",
  },
  dark: {
    card: "wash-dark text-white shadow-lift",
    icon: "bg-white/10 text-brand-yellow",
    num: "text-white/25",
    body: "text-white/75",
    cta: "btn bg-brand-yellow text-brand-ink hover:bg-brand-yellow-deep focus-visible:ring-offset-brand-charcoal-deep",
  },
  light: {
    card: "border border-brand-charcoal/10 bg-white text-brand-charcoal shadow-card",
    icon: "bg-brand-yellow/20 text-brand-ochre",
    num: "text-brand-charcoal/20",
    body: "text-brand-charcoal/80",
    cta: "btn-dark",
  },
} as const;

export default function PartnerWithUs() {
  const { t } = useLanguage();
  const openDonateModal = useDonateModal();
  const CARDS = CARD_META.map((meta, i) => ({ ...meta, ...t.partner.cards[i] }));

  return (
    <section id="partner" className="scroll-mt-24 bg-white section">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.eyebrows.getInvolved}
          title={t.partner.heading}
          intro={t.partner.intro}
          align="left"
        />

        <RevealGroup className="mt-14 grid gap-5 md:grid-cols-3 lg:gap-6">
          {CARDS.map((card, i) => {
            const theme = THEME[card.theme];
            const cta = (
              <>
                {card.cta}
                <ArrowRight size={16} />
              </>
            );
            return (
              <RevealItem key={card.id} className="h-full">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-[2rem] p-8 lg:p-9 ${theme.card}`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${theme.icon}`}
                    >
                      <card.Icon size={26} />
                    </span>
                    <span
                      aria-hidden="true"
                      className={`font-display text-4xl font-semibold leading-none ${theme.num}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-14 font-display text-3xl font-semibold tracking-tight">
                    {card.title}
                  </h3>
                  <p className={`mt-3 flex-1 text-pretty text-[15px] leading-relaxed ${theme.body}`}>
                    {card.text}
                  </p>
                  <div className="mt-8">
                    {card.id === "donate" ? (
                      <button onClick={openDonateModal} className={theme.cta}>
                        {cta}
                      </button>
                    ) : (
                      <Link to={card.href} className={theme.cta}>
                        {cta}
                      </Link>
                    )}
                  </div>
                </motion.div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
