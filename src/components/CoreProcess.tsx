import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import KitRoute from "./KitRoute";
import { ImageReveal } from "./Motion";
import { useLanguage } from "../i18n";

// The charity's own photos, matched to each step of the process.
const STEP_META = [
  { no: "01", image: "/images/prep/prep-pettah-street-cropped.jpg" },
  { no: "02", image: "/images/prep/prep-market-counter.jpg" },
  { no: "03", image: "/images/prep/prep-trolley-supplies.jpg" },
];

export default function CoreProcess() {
  const { t } = useLanguage();
  const steps = STEP_META.map((meta, i) => ({ ...meta, ...t.coreProcess.steps[i] }));
  return (
    <section id="how-we-work" className="scroll-mt-24 bg-brand-cream section">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.eyebrows.process}
          title={t.coreProcess.heading}
          intro={t.coreProcess.intro}
          align="left"
        />

        <KitRoute labels={t.coreProcess.route} />

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-7">
          {steps.map((step, i) => (
            <Reveal key={step.no} delay={i * 0.12} className="h-full">
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card"
              >
                <ImageReveal delay={i * 0.12} className="aspect-[4/3] overflow-hidden">
                  <img
                    src={step.image}
                    alt={step.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/30 to-transparent" />
                  <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-yellow font-display text-lg font-semibold text-brand-ink">
                    {step.no}
                  </span>
                </ImageReveal>
                <div className="flex flex-1 flex-col p-7 lg:p-8">
                  <h3 className="font-display text-xl font-semibold leading-snug text-brand-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-pretty text-[15px] leading-relaxed text-brand-charcoal/80">
                    {step.text}
                  </p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
