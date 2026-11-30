import { motion, type Variants } from "framer-motion";
import Reveal from "./Reveal";
import { renderRich } from "../i18n";
import type { ReactNode } from "react";

/**
 * The title rises out of a clipping mask.
 *
 * The in-view trigger MUST sit on the (visible) mask wrapper, not on the
 * heading itself: IntersectionObserver clips against ancestor overflow, so a
 * heading parked outside an `overflow-hidden` parent never reports as in
 * view and would stay stranded at its start position forever. The wrapper is
 * always visible, so it fires reliably and drives the child through
 * variant propagation.
 */
const maskedTitle: Variants = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 0.85, delay: 0.05, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * Consistent section header block. `align` and `tone` let each page keep
 * one design language while varying composition.
 *
 * The title rises out of a clipping mask rather than simply fading, so the
 * heading reads as being typeset into place. Everything around it fades up.
 */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "dark",
  className = "",
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
  className?: string;
  children?: ReactNode;
}) {
  const isLight = tone === "light";
  const alignCls =
    align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl";

  return (
    <div className={`${alignCls} ${className}`}>
      {eyebrow && (
        <Reveal>
          <p className={`mb-5 ${isLight ? "eyebrow-light" : "eyebrow"}`}>
            {eyebrow}
          </p>
        </Reveal>
      )}
      {/* Clipping mask: the heading slides up from beneath its own baseline. */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="overflow-hidden pb-1"
      >
        <motion.h2
          variants={maskedTitle}
          className={`h-display text-section ${
            isLight ? "text-white" : "text-brand-charcoal"
          }`}
        >
          {typeof title === "string" ? renderRich(title) : title}
        </motion.h2>
      </motion.div>

      {intro && (
        <Reveal delay={0.1}>
          <p
            className={`mt-6 text-pretty text-body-lg ${
              align === "center" ? "mx-auto max-w-xl" : "max-w-xl"
            } ${isLight ? "text-white/75" : "text-brand-charcoal/80"}`}
          >
            {renderRich(intro)}
          </p>
        </Reveal>
      )}
      {children}
    </div>
  );
}
