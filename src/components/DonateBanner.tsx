import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n";
import { ArrowRight } from "./icons";

/**
 * Full-width emotional closing CTA. Large photograph, gradient overlay,
 * gentle parallax float. Reused at the foot of most pages to keep the
 * donate / volunteer funnel present without feeling pushy.
 */
export default function DonateBanner({
  image = "/images/prep/prep-boy-wrapping.jpg",
}: {
  image?: string;
}) {
  const { t } = useLanguage();
  const c = t.donateBanner;

  return (
    <section className="bg-brand-cream py-16 sm:py-24">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]"
        >
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-charcoal-deep via-brand-charcoal-deep/85 to-brand-charcoal-deep/40" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-yellow/20 blur-3xl" />

        <div className="relative px-7 py-16 sm:px-14 sm:py-24 lg:px-20 lg:py-28">
          <div className="max-w-2xl">
            <span className="chip-dark">{c.eyebrow}</span>
            <h2 className="mt-6 h-display text-section text-white">
              {c.title}
              <span className="text-brand-yellow"> {c.titleAccent}</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80">
              {c.intro}
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link to="/#partner" className="btn-primary text-base">
                {c.donate}
                <ArrowRight />
              </Link>
              <Link to="/#partner" className="btn-ghost-light text-base">
                {c.volunteer}
              </Link>
            </div>
          </div>
        </div>
        </motion.div>
      </div>
    </section>
  );
}
