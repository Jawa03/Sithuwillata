import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EASE, DrawUnderline, SplitWords } from "./Motion";

export type HeroSlide = {
  src: string;
  /** CSS object-position, to keep faces and subjects in frame. */
  position?: string;
};

const SLIDE_INTERVAL_MS = 6500;

/**
 * The one opening template for every page, home included: a full-bleed
 * photograph (or slow cross-fading set of them) with the navigation resting
 * on top, and the label, headline, intro and actions set over its darkened
 * lower edge.
 *
 * Motion: photos cross-fade, the headline rises word by word, the accent line is underlined by hand, and the copy eases
 * away as the page scrolls past. The photos themselves stay still on scroll.
 * Slides advance on their own; there are no on-photo controls.
 */
export default function PageHeader({
  id,
  eyebrow,
  title,
  accent,
  subtitle,
  image,
  imagePosition = "center",
  slides,
  children,
}: {
  id?: string;
  eyebrow?: string;
  /** First line of the headline, set in white. */
  title: string;
  /** Optional second line, set in italic yellow with a drawn underline. */
  accent?: string;
  subtitle?: ReactNode;
  /** A single photo. Ignored when `slides` is given. */
  image?: string;
  imagePosition?: string;
  slides?: readonly HeroSlide[];
  /** Buttons or links under the intro. */
  children?: ReactNode;
}) {
  const reduce = useReducedMotion();
  const frames: readonly HeroSlide[] =
    slides && slides.length > 0 ? slides : [{ src: image ?? "", position: imagePosition }];
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce || frames.length < 2) return;
    const timer = window.setTimeout(
      () => setActive((current) => (current + 1) % frames.length),
      SLIDE_INTERVAL_MS
    );
    return () => window.clearTimeout(timer);
  }, [reduce, active, frames.length]);

  // Copy drifts up and fades as the hero leaves the viewport.
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const titleWords = title.trim().split(/\s+/).length;
  const accentDelay = 0.25 + titleWords * 0.06;
  const afterTitle = accentDelay + (accent ? 0.35 : 0);

  return (
    <section ref={ref} id={id} className="bg-brand-ink">
      <div className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-brand-ink">
        {/* Photos: slow cross-fades between slides, no zoom */}
        <div className="absolute inset-0">
          {frames.map((frame, index) => {
            const isActive = index === active;
            return (
              <motion.img
                key={frame.src}
                src={frame.src}
                alt=""
                aria-hidden="true"
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                initial={{ opacity: index === 0 ? 1 : 0 }}
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 1.6, ease: EASE }}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: frame.position ?? "center" }}
              />
            );
          })}
        </div>

        {/* Overlays: keep the photo vivid, deepen the base and left edge for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/95 via-brand-ink/35 to-brand-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-ink/60 via-brand-ink/10 to-transparent" />

        <motion.div
          style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
          className="container-x relative flex h-full flex-col justify-end pb-14 sm:pb-20 lg:pb-24"
        >
          <div className="max-w-4xl">
            {eyebrow && (
              <motion.p
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
                className="eyebrow-light mb-6"
              >
                {eyebrow}
              </motion.p>
            )}

            <h1 className="h-display text-hero text-white">
              <span className="block">
                <SplitWords text={title} delay={0.25} />
              </span>
              {accent && (
                <span className="relative mt-1 inline-block font-serif italic text-brand-yellow">
                  <SplitWords text={accent} delay={accentDelay} />
                  <DrawUnderline delay={afterTitle + 0.2} className="text-brand-yellow/70" />
                </span>
              )}
            </h1>

            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: afterTitle, ease: EASE }}
                className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-white/85 sm:text-lg"
              >
                {subtitle}
              </motion.p>
            )}

            {children && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: afterTitle + 0.15, ease: EASE }}
                className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4"
              >
                {children}
              </motion.div>
            )}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
