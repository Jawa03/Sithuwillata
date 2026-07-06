import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage, renderRich } from "../i18n";
import { useContent } from "../content";
import { ArrowRight } from "./icons";

const HERO_SLIDE_INTERVAL_MS = 5500;

const HERO_SLIDES = [
  {
    src: "https://www.unicef.org/srilanka/sites/unicef.org.srilanka/files/styles/hero_extended/public/Students%20lined%20up%20and%20ready%20for%20classroom%20activities.jpg.webp?itok=pE3Oqso0",
    objectPosition: "center 45%",
  },
  {
    src: "https://www.unicef.org/srilanka/sites/unicef.org.srilanka/files/styles/hero_extended/public/EDSC00747.webp?itok=3qjVfkJT",
    objectPosition: "center 42%",
  },
  {
    src: "https://www.unicef.org/srilanka/sites/unicef.org.srilanka/files/styles/hero_extended/public/C_DSC0885.webp?itok=7OzBczfX",
    objectPosition: "center 48%",
  },
] as const;

export default function Hero() {
  const { t } = useLanguage();
  const { hero, stats } = useContent();
  const ref = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "38%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);
    }, HERO_SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion, activeSlide]);

  const floatStats = stats.slice(0, 2);

  return (
    <section
      id="top"
      ref={ref}
      className="bg-brand-cream px-3 pb-3 pt-24 sm:px-4 sm:pb-4 sm:pt-28 lg:px-5"
    >
      <div className="relative h-[90svh] min-h-[620px] w-full overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem]">
        {/* Background slideshow */}
        <motion.div style={{ scale: scaleBg }} className="absolute inset-0">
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
                duration: shouldReduceMotion ? 0 : 1.4,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: slide.objectPosition }}
            />
          ))}
        </motion.div>

        {/* Overlays: keep the photo vivid, darken bottom-left for legibility */}
        <div className="absolute inset-0 bg-brand-charcoal-deep/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal-deep/90 via-brand-charcoal-deep/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal-deep/45 to-transparent" />

        {/* Hero content */}
        <motion.div
          style={{ y: yText, opacity }}
          className="relative flex h-full flex-col justify-end p-7 sm:p-12 lg:p-16"
        >
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="chip-dark"
            >
              {hero.badge}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 h-display text-hero text-white"
            >
              {hero.titlePre}
              <span className="text-brand-yellow">{hero.titleAccent}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl"
            >
              {renderRich(hero.subtitle)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Link to="/#partner" className="btn-primary text-base">
                {t.hero.donate}
                <ArrowRight />
              </Link>
              <Link to="/impact" className="btn-ghost-light text-base">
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
                        ? "w-8 bg-brand-yellow"
                        : "w-3 bg-white/40 group-hover/dot:bg-white/70"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Floating glass stat cards */}
        <div className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col gap-4 lg:flex">
          {floatStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="w-52 rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-xl"
            >
              <p className="font-display text-4xl font-bold text-brand-yellow">
                {stat.value.toLocaleString("en-US")}
                {stat.suffix}
              </p>
              <p className="mt-1 text-sm font-medium text-white/85">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/70 lg:flex"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.3em]">
            {t.hero.scroll}
          </span>
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/40 p-1">
            <motion.span
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-1 rounded-full bg-brand-yellow"
            />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
