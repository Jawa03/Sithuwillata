import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n";
import { useDonateModal } from "./DonateModal";
import { ArrowRight } from "./icons";

/**
 * Full-width emotional closing CTA. Large photograph, gradient overlay,
 * gentle parallax float. Reused at the foot of most pages to keep the
 * donate / volunteer funnel present without feeling pushy.
 */
export default function DonateBanner({
  image = "/images/prep/prep-wrapping-parcels.jpg",
  secondary,
}: {
  image?: string;
  /** Replaces the default "Volunteer" link, e.g. on the Volunteer page itself. */
  secondary?: { label: string; to: string };
}) {
  const { t } = useLanguage();
  const c = t.donateBanner;
  const openDonateModal = useDonateModal();
  const ref = useRef<HTMLElement>(null);

  // The photograph drifts slightly slower than the page, so the banner gains
  // depth as it scrolls past without ever detaching from its frame.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="bg-brand-cream section-tight">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem]"
        >
        <motion.img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          style={{ y: imageY }}
          className="absolute inset-0 h-[116%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-ink via-brand-ink/85 to-brand-ink/40" />

        <div className="relative px-7 py-16 sm:px-14 sm:py-24 lg:px-20 lg:py-28">
          <div className="max-w-2xl">
            <h2 className="h-display text-section text-white">
              {c.title}
              <span className="font-serif italic text-brand-yellow"> {c.titleAccent}</span>
            </h2>
            <p className="mt-6 max-w-lg text-body-lg text-white/80">
              {c.intro}
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button onClick={openDonateModal} className="btn-primary text-base focus-visible:ring-offset-brand-ink">
                {c.donate}
                <ArrowRight />
              </button>
              <Link to={secondary?.to ?? "/volunteer"} className="btn-ghost-light text-base">
                {secondary?.label ?? c.volunteer}
              </Link>
            </div>
          </div>
        </div>
        </motion.div>
      </div>
    </section>
  );
}
