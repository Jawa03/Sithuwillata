import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../i18n";

/**
 * Vertical impact timeline on a dark, warm-washed canvas. A growing centre
 * line ties the milestones together; cards alternate sides on desktop.
 */
export default function Journey() {
  const { t } = useLanguage();
  const j = t.journey;

  return (
    <section className="wash-dark py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={j.eyebrow}
          title={j.title}
          intro={j.intro}
          tone="light"
        />

        <div className="relative mx-auto mt-16 max-w-3xl sm:mt-20">
          {/* centre line */}
          <div className="absolute left-4 top-2 h-full w-px bg-white/15 sm:left-1/2 sm:-translate-x-1/2" />
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-brand-yellow to-brand-yellow/20 sm:left-1/2 sm:-translate-x-1/2"
          />

          <div className="space-y-10 sm:space-y-14">
            {j.milestones.map((m, i) => {
              const left = i % 2 === 0;
              return (
                <div
                  key={m.year}
                  className={`relative pl-14 sm:pl-0 ${
                    left ? "sm:pr-[calc(50%+2.5rem)]" : "sm:pl-[calc(50%+2.5rem)]"
                  }`}
                >
                  {/* node */}
                  <span className="absolute left-4 top-2 z-10 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center sm:left-1/2">
                    <span className="absolute h-3.5 w-3.5 rounded-full bg-brand-yellow" />
                    <span className="absolute h-3.5 w-3.5 animate-pulse-ring rounded-full bg-brand-yellow/60 motion-reduce:animate-none" />
                  </span>

                  <Reveal direction={left ? "left" : "right"}>
                    <div
                      className={`rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm sm:p-7 ${
                        left ? "sm:text-right" : "sm:text-left"
                      }`}
                    >
                      <span className="font-display text-2xl font-bold text-brand-yellow">
                        {m.year}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-semibold text-white">
                        {m.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/65">
                        {m.text}
                      </p>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
