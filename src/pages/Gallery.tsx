import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import DonateBanner from "../components/DonateBanner";
import { useLanguage } from "../i18n";
import { useContent } from "../content";
import { Close } from "../components/icons";

export default function Gallery() {
  const { t } = useLanguage();
  const { gallery } = useContent();
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const go = useCallback(
    (dir: number) =>
      setIndex((i) =>
        i === null ? i : (i + dir + gallery.length) % gallery.length
      ),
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
      <PageHeader
        eyebrow={t.pages.gallery.eyebrow}
        title={t.pages.gallery.title}
        subtitle={t.pages.gallery.subtitle}
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="container-x">
          {gallery.length === 0 ? (
            <div className="mx-auto max-w-md rounded-3xl border border-dashed border-brand-charcoal/15 bg-brand-cream/60 px-8 py-16 text-center">
              <p className="font-display text-xl font-semibold text-brand-charcoal">
                Photos on the way
              </p>
              <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/70">
                We're gathering moments from our latest visits — check back soon.
              </p>
            </div>
          ) : (
            <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid">
              {gallery.map((img, i) => (
                <Reveal key={`${img.src}-${i}`} delay={(i % 3) * 0.06}>
                  <figure
                    onClick={() => setIndex(i)}
                    className="group relative cursor-pointer overflow-hidden rounded-[1.5rem] border border-brand-charcoal/5 bg-brand-cream-deep shadow-card"
                  >
                    <img
                      src={img.src}
                      alt={img.caption}
                      loading="lazy"
                      decoding="async"
                      className="w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-brand-charcoal-deep/0 transition-colors duration-300 group-hover:bg-brand-charcoal-deep/15" />
                    {/* zoom cue */}
                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-brand-charcoal opacity-0 shadow-soft backdrop-blur transition-all duration-300 group-hover:opacity-100">
                      <ExpandIcon />
                    </span>
                    {img.caption && (
                      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-charcoal-deep/85 to-transparent p-5 pt-12 text-sm font-medium text-white transition-all duration-300 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
                        {img.caption}
                      </figcaption>
                    )}
                  </figure>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <DonateBanner image="/images/prep/prep-pettah-street.jpg" />

      {/* Lightbox */}
      <AnimatePresence>
        {index !== null && gallery[index] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-charcoal-deep/85 p-4 backdrop-blur-md sm:p-8"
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

            <motion.figure
              key={gallery[index].src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86vh] w-full max-w-4xl"
            >
              <img
                src={gallery[index].src}
                alt={gallery[index].caption}
                className="mx-auto max-h-[76vh] w-auto rounded-2xl object-contain shadow-lift"
              />
              {gallery[index].caption && (
                <figcaption className="mt-4 text-center text-sm font-medium text-white/80">
                  {gallery[index].caption}
                </figcaption>
              )}
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ExpandIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 4H5a1 1 0 00-1 1v4M15 4h4a1 1 0 011 1v4M9 20H5a1 1 0 01-1-1v-4M15 20h4a1 1 0 001-1v-4" />
    </svg>
  );
}

function ArrowIcon({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      className={dir === "left" ? "rotate-180" : ""}
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
