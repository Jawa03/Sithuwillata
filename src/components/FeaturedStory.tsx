import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { useLanguage } from "../i18n";
import { useContent } from "../content";
import { Quote } from "./icons";

export default function FeaturedStory() {
  const { t } = useLanguage();
  const { story } = useContent();
  return (
    <section className="relative overflow-hidden bg-white section">
      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Quote / text */}
          <div className="order-2 lg:order-1">
            <Reveal>
              <span className="eyebrow">
                {t.featuredStory.eyebrow}
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <Quote className="mt-6 text-brand-maroon/30" size={48} />
            </Reveal>
            <Reveal delay={0.1}>
              <blockquote className="mt-2 font-display text-3xl font-medium leading-[1.25] tracking-tight text-brand-maroon sm:text-4xl lg:text-[2.7rem]">
                {story.quote}
              </blockquote>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex items-center gap-4">
                <div>
                  <p className="text-base font-semibold text-brand-maroon">{story.name}</p>
                  <p className="text-sm text-brand-maroon/60">{story.place}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <p className="mt-8 max-w-lg text-body-lg text-brand-maroon/70">
                {story.body}
              </p>
            </Reveal>
          </div>

          {/* Portrait card */}
          <Reveal delay={0.1} className="order-1 lg:order-2">
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-2xl"
            >
              <img
                src={story.image}
                alt="A student supported by Sithuwillata Athwalak"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/40 to-transparent" />
              <div className="absolute bottom-5 left-5 rounded-2xl bg-white/10 px-5 py-3 backdrop-blur-md">
                <p className="text-sm font-semibold text-white">
                  {story.badge}
                </p>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
