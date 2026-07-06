import { motion } from "framer-motion";
import Reveal, { RevealGroup, RevealItem } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../i18n";
import { Quote } from "./icons";

/**
 * Testimonials — a lead quote card plus a supporting grid. Real faces and
 * voices build the emotional trust that converts visitors into supporters.
 */
export default function Testimonials() {
  const { t } = useLanguage();
  const tt = t.testimonials;
  const [lead, ...rest] = tt.items;

  return (
    <section className="bg-brand-cream py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={tt.eyebrow}
          title={tt.title}
          intro={tt.intro}
          align="left"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
          {/* Lead testimonial — photo + quote */}
          <Reveal>
            <figure className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-[2rem] p-8 shadow-card sm:p-10">
              <img
                src={lead.image}
                alt={lead.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal-deep via-brand-charcoal-deep/60 to-brand-charcoal-deep/10" />
              <div className="relative">
                <Quote className="text-brand-yellow" size={44} />
                <blockquote className="mt-4 font-display text-2xl font-medium leading-snug text-white sm:text-[1.75rem]">
                  {lead.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="h-px w-8 bg-brand-yellow" />
                  <span>
                    <span className="block text-sm font-semibold text-white">
                      {lead.name}
                    </span>
                    <span className="block text-xs text-white/70">
                      {lead.role}
                    </span>
                  </span>
                </figcaption>
              </div>
            </figure>
          </Reveal>

          {/* Supporting quote cards */}
          <RevealGroup className="grid gap-6">
            {rest.map((item) => (
              <RevealItem key={item.name}>
                <motion.figure
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex h-full flex-col rounded-[2rem] border border-brand-charcoal/5 bg-white p-8 shadow-card"
                >
                  <Quote className="text-brand-yellow/50" size={32} />
                  <blockquote className="mt-3 flex-1 text-pretty text-lg font-medium leading-relaxed text-brand-charcoal/85">
                    {item.quote}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-yellow/30"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-brand-charcoal">
                        {item.name}
                      </span>
                      <span className="block text-xs text-brand-charcoal/60">
                        {item.role}
                      </span>
                    </span>
                  </figcaption>
                </motion.figure>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
