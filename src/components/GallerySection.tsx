import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../i18n";
import { useContent, type GalleryImage } from "../content";
import { ArrowRight, Close } from "./icons";

/**
 * Masonry photo grid with a lightbox. With no props it shows the site
 * gallery on the Activities page (the old /gallery route redirects to
 * #gallery); project pages pass their own photos and heading.
 */
export default function GallerySection({
  images,
  id = "gallery",
  eyebrow,
  title,
  intro,
  tone = "cream",
}: {
  images?: GalleryImage[];
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  tone?: "cream" | "white";
} = {}) {
  const { t } = useLanguage();
  const content = useContent();
  const gallery = images ?? content.gallery;
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState<number | null>(null);
  // +1 when moving to the next image, -1 for the previous, drives the
  // slide direction inside the lightbox.
  const [direction, setDirection] = useState(0);

  const close = useCallback(() => setIndex(null), []);
  const go = useCallback(
    (dir: number) => {
      setDirection(dir);
      setIndex((i) =>
        i === null ? i : (i + dir + gallery.length) % gallery.length
      );
    },
    [gallery.length]
  );

  useEffect(() => {
    if (index === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, go]);

  return (
    <>
      <section id={id} className={`scroll-mt-24 section ${tone === "white" ? "bg-white" : "bg-brand-cream"}`}>
        <div className="container-x">
          <SectionHeading
            eyebrow={eyebrow ?? t.eyebrows.pages.gallery}
            title={title ?? t.pages.gallery.title}
            intro={intro ?? (images ? undefined : t.pages.gallery.subtitle)}
            align="left"
            className="mb-14"
          />
          {gallery.length === 0 ? (
            <div className="mx-auto max-w-md rounded-3xl border border-dashed border-brand-charcoal/15 bg-brand-cream/60 px-8 py-16 text-center">
              <p className="font-display text-xl font-semibold text-brand-charcoal">
                Photos on the way
              </p>
              <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/80">
                We're gathering moments from our latest visits. Check back soon.
              </p>
            </div>
          ) : (
            <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid">
              {gallery.map((img, i) => (
                <motion.div
                  key={`${img.src}-${i}`}
                  // Each photo unveils upward from a clip, staggered by column.
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 40, clipPath: "inset(18% 0% 0% 0%)" }
                  }
                  // Ends past the edges so the hover lift and shadow are never clipped.
                  whileInView={{ opacity: 1, y: 0, clipPath: "inset(-12% -12% -12% -12%)" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.9,
                    ease: [0.16, 1, 0.3, 1],
                    delay: (i % 3) * 0.1,
                  }}
                >
                  <motion.figure
                    onClick={() => {
                      setDirection(0);
                      setIndex(i);
                    }}
                    whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative cursor-pointer overflow-hidden rounded-2xl border border-brand-charcoal/5 bg-brand-cream-deep shadow-card transition-shadow duration-500 hover:shadow-lift"
                  >
                    <img
                      src={img.src}
                      alt={img.caption}
                      loading="lazy"
                      decoding="async"
                      className="w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-brand-ink/0 transition-colors duration-300 group-hover:bg-brand-ink/15" />
                    {/* open-in-lightbox cue */}
                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-brand-charcoal opacity-0 shadow-soft backdrop-blur transition-all duration-300 group-hover:opacity-100">
                      <ExpandIcon />
                    </span>
                    {img.caption && (
                      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-ink/85 to-transparent p-5 pt-12 text-sm font-medium text-white transition-all duration-300 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
                        {img.caption}
                      </figcaption>
                    )}
                  </motion.figure>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {index !== null && gallery[index] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-ink/85 p-4 backdrop-blur-md sm:p-8"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={gallery[index].caption || "Gallery image"}
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              <Close />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20 sm:left-6"
            >
              <ArrowIcon dir="left" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20 sm:right-6"
            >
              <ArrowIcon dir="right" />
            </button>

            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
              <motion.figure
                key={gallery[index].src}
                custom={direction}
                variants={{
                  enter: (dir: number) =>
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: dir * 64 },
                  center: { opacity: 1, x: 0 },
                  exit: (dir: number) =>
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: dir * -64 },
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[86vh] w-full max-w-4xl"
              >
                <img
                  src={gallery[index].src}
                  alt={gallery[index].caption}
                  className="mx-auto max-h-[76vh] w-auto rounded-2xl object-contain shadow-lift"
                />
                {gallery[index].caption && (
                  <motion.figcaption
                    initial={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.15 }}
                    className="mt-4 text-center text-sm font-medium text-white/80"
                  >
                    {gallery[index].caption}
                    <span className="mt-1 block text-xs text-white/50">
                      {index + 1} / {gallery.length}
                    </span>
                  </motion.figcaption>
                )}
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ExpandIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9.5 4.5H6A1.5 1.5 0 0 0 4.5 6v3.5M14.5 4.5H18A1.5 1.5 0 0 1 19.5 6v3.5M9.5 19.5H6A1.5 1.5 0 0 1 4.5 18v-3.5M14.5 19.5H18a1.5 1.5 0 0 0 1.5-1.5v-3.5" />
    </svg>
  );
}

function ArrowIcon({ dir }: { dir: "left" | "right" }) {
  return (
    <ArrowRight size={22} className={dir === "left" ? "rotate-180" : ""} />
  );
}
