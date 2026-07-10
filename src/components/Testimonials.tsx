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
    <section className="bg-brand-cream section">
      <div className="container-x">
        <SectionHeading
          eyebrow={tt.eyebrow}
          title={tt.title}
          intro={tt.intro}
          align="left"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
          {/* Lead testimonial — photo + quote */}
          <Reveal>
            <figure className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-[2rem] p-8 shadow-card sm:p-10">
              <img
                src={lead.image}
                alt={lead.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/60 to-brand-ink/10" />
              <div className="relative">
                <Quote className="text-brand-cream/70" size={40} />
                <blockquote className="mt-4 font-display text-2xl font-medium leading-snug text-white sm:text-[1.75rem]">
                  {lead.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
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
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex h-full flex-col rounded-3xl border border-brand-maroon/5 bg-white p-8 shadow-card"
                >
                  <Quote className="text-brand-maroon/50" size={32} />
                  <blockquote className="mt-3 flex-1 text-pretty text-lg font-medium leading-relaxed text-brand-maroon/85">
                    {item.quote}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-maroon/15 font-display text-lg font-semibold text-brand-maroon"
                    >
                      {item.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-brand-maroon">
                        {item.name}
                      </span>
                      <span className="block text-xs text-brand-maroon/60">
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
