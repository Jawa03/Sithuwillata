import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage, renderRich } from "../i18n";
import { useContent } from "../content";
import { ArrowRight } from "./icons";

const HERO_SLIDE_INTERVAL_MS = 6500;

// The charity's own photos — never hotlinked third-party imagery.
const HERO_SLIDES = [
  {
    src: "/images/prep/prep-sorting-supplies.jpg",
    objectPosition: "center 68%",
  },
  {
    src: "/images/prep/prep-night-packing.jpg",
    objectPosition: "center 55%",
  },
  {
    src: "/images/prep/prep-pettah-street.jpg",
    objectPosition: "center 55%",
  },
] as const;

export default function Hero() {
  const { t } = useLanguage();
  const { hero } = useContent();
  const ref = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);
    }, HERO_SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion, activeSlide]);

  return (
    <section
      id="top"
      ref={ref}
      className="bg-brand-cream px-3 pb-3 pt-24 sm:px-4 sm:pb-4 sm:pt-28 lg:px-5"
    >
      <div className="relative h-[88svh] min-h-[600px] w-full overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]">
        {/* Background slideshow — slow cross-fades only, no zooming */}
        <div className="absolute inset-0">
          {HERO_SLIDES.map((slide, index) => (
            <motion.img
              key={slide.src}
              src={slide.src}
              alt=""
              aria-hidden="true"
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              animate={{ opacity: activeSlide === index ? 1 : 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 1.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: slide.objectPosition }}
            />
          ))}
        </div>

        {/* Overlays: keep the photo vivid, deepen the base for legibility */}
        <div className="absolute inset-0 bg-brand-ink/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/90 via-brand-ink/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-ink/40 via-transparent to-transparent" />

        {/* Hero content */}
        <motion.div
          style={{ y: yText, opacity }}
          className="relative flex h-full flex-col justify-end p-7 sm:p-12 lg:p-16"
        >
          <div className="max-w-4xl">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="chip-dark"
            >
              {hero.badge}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 h-display text-hero text-white"
            >
              {hero.titlePre}
              <span className="font-serif italic text-brand-yellow">
                {hero.titleAccent}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-body-lg text-white/85"
            >
              {renderRich(hero.subtitle)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Link to="/#partner" className="btn-light text-base">
                {t.hero.donate}
                <ArrowRight />
              </Link>
              <Link to="/#partner" className="btn-ghost-light text-base">
                {t.hero.volunteer}
              </Link>
            </motion.div>

            {/* Slide indicators */}
            <div className="mt-8 flex items-center gap-2" role="tablist" aria-label="Hero slideshow">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.src}
                  role="tab"
                  aria-selected={activeSlide === index}
                  aria-label={`Slide ${index + 1}`}
                  onClick={() => setActiveSlide(index)}
                  className="group/dot flex h-8 items-center"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-500 ease-out-expo ${
                      activeSlide === index
                        ? "w-8 bg-white"
                        : "w-3 bg-white/40 group-hover/dot:bg-white/70"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
