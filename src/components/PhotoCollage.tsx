import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { EASE } from "./Motion";

type CollagePhoto = { src: string; alt: string };

/**
 * Three real photos fanned like prints on a table. They slide in one after
 * another, then drift apart slightly as the section scrolls (translate
 * only, no zoom). The caption says what the photos are, so nobody mistakes
 * them for a specific project.
 */
export default function PhotoCollage({ photos, caption }: { photos: readonly CollagePhoto[]; caption: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = [
    useTransform(scrollYProgress, [0, 1], [30, -30]),
    useTransform(scrollYProgress, [0, 1], [-20, 20]),
    useTransform(scrollYProgress, [0, 1], [45, -15]),
  ];
  // Position and size per print; rotation lives on its own layer because
  // Framer Motion's inline transform would override a rotate class.
  const layout = [
    { box: "left-0 top-6 w-[58%] aspect-[4/3]", tilt: "-rotate-[5deg]" },
    { box: "right-0 top-0 w-[46%] aspect-[3/4]", tilt: "rotate-[4deg]" },
    { box: "bottom-0 left-[22%] w-[52%] aspect-[4/3]", tilt: "-rotate-[1.5deg]" },
  ];

  return (
    <figure ref={ref} className="relative">
      <div className="relative h-[280px] sm:h-[440px]">
        {photos.slice(0, 3).map((photo, i) => (
          <motion.div
            key={photo.src}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: i * 0.15, ease: EASE }}
            className={`absolute ${layout[i].box}`}
            style={{ zIndex: i === 2 ? 3 : i + 1 }}
          >
            <div className={`h-full w-full ${layout[i].tilt}`}>
              <motion.div
                style={reduce ? undefined : { y: drift[i] }}
                className="h-full w-full overflow-hidden rounded-2xl border-[6px] border-white bg-brand-cream-deep shadow-lift"
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" className="h-full w-full object-cover" />
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
      <figcaption className="mt-6 text-center text-xs font-medium text-brand-charcoal/60 lg:text-right">{caption}</figcaption>
    </figure>
  );
}
