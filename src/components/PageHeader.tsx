import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { renderRich } from "../i18n";
import type { ReactNode } from "react";

/**
 * The one shared opening template for every inner page: eyebrow + title +
 * intro on the left, a photo on the right, closed off by a hairline rule.
 * Keeping this identical across pages gives the site a consistent start
 * while the homepage keeps its own full hero.
 */
export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt = "",
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-brand-cream pt-32 sm:pt-36">
      <div className="container-x pb-14 sm:pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            {eyebrow && (
              <Reveal>
                <span className="eyebrow">{eyebrow}</span>
              </Reveal>
            )}
            <Reveal delay={0.05}>
              <h1 className="mt-5 h-display text-hero text-brand-charcoal">
                {renderRich(title)}
              </h1>
            </Reveal>
            {subtitle && (
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl text-pretty text-body-lg text-brand-charcoal/70">
                  {subtitle}
                </p>
              </Reveal>
            )}
            {children}
          </div>

          <Reveal direction="left" delay={0.1}>
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift"
            >
              <img
                src={image}
                alt={imageAlt}
                aria-hidden={imageAlt === "" ? "true" : undefined}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/25 to-transparent" />
            </motion.div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
