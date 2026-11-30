import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Fragment, type ReactNode } from "react";

/*
 * The site's shared motion vocabulary. Every effect here settles to a calm
 * resting state, and each one either respects <MotionConfig reducedMotion>
 * or checks useReducedMotion itself.
 */

export const EASE = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------ */
/* Headline words that rise out of their own baseline, one by one      */
/* ------------------------------------------------------------------ */

export function SplitWords({
  text,
  delay = 0,
  stagger = 0.06,
}: {
  text: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.trim().split(/\s+/);
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {/* Padding gives italic overhangs and descenders room inside the mask. */}
          <span className="-mb-[0.14em] -mr-[0.08em] inline-block overflow-hidden pb-[0.14em] pr-[0.08em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.95, delay: delay + i * stagger, ease: EASE }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Hand-drawn underline that strokes itself in beneath a phrase         */
/* ------------------------------------------------------------------ */

export function DrawUnderline({ delay = 0, className = "" }: { delay?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 24"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute -bottom-[0.3em] left-0 h-[0.32em] w-full overflow-visible ${className}`}
    >
      <motion.path
        d="M3 13 C 60 9, 128 8, 180 11 S 262 17, 297 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{
          pathLength: { duration: 1.1, delay, ease: EASE },
          opacity: { duration: 0.01, delay },
        }}
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Photograph revealed by a rising clip (no zoom)                       */
/* ------------------------------------------------------------------ */

const revealFrame: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  show: (delay: number) => ({
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.1, delay, ease: EASE },
  }),
};

export function ImageReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  // The frame needs a definite size (aspect ratio or height); the inner layer
  // fills it absolutely, so children are usually an absolutely placed <img>.
  if (reduce) {
    return (
      <div className={`relative ${className}`}>
        <div className="absolute inset-0">{children}</div>
      </div>
    );
  }
  return (
    <motion.div
      className={`relative ${className}`}
      custom={delay}
      variants={revealFrame}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      <div className="absolute inset-0">{children}</div>
    </motion.div>
  );
}
