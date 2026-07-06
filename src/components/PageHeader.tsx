import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { renderRich } from "../i18n";
import type { ReactNode } from "react";

/**
 * Premium inner-page hero. Optional side image gives each page its own
 * composition while keeping a single design language. Falls back to a clean
 * editorial header when no image is supplied.
 */
export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  image,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative bg-brand-cream pt-32 sm:pt-40">
      {/* warm ambient accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-yellow/10 blur-3xl" />
        <div className="absolute right-0 top-40 h-64 w-64 rounded-full bg-brand-yellow/5 blur-3xl" />
      </div>

      <div className="container-x relative pb-16 sm:pb-20">
        <div
          className={
            image
              ? "grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16"
              : ""
          }
        >
          <div className={image ? "" : "max-w-3xl"}>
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
                <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-brand-charcoal/70">
                  {subtitle}
                </p>
              </Reveal>
            )}
            {children}
          </div>

          {image && (
            <Reveal direction="left">
              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-[5/4] overflow-hidden rounded-[2.5rem] shadow-lift"
              >
                <img
                  src={image}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal-deep/25 to-transparent" />
              </motion.div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
