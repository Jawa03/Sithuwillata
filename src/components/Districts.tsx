import { motion } from "framer-motion";
import Reveal, { RevealGroup, RevealItem } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../i18n";
import { MapPin } from "./icons";

/**
 * "Across the island" — district highlights beside a stylised, abstract map
 * of Sri Lanka rendered as glowing nodes. No external map asset needed, so it
 * stays fast and works offline / prerendered.
 */
export default function Districts() {
  const { t } = useLanguage();
  const d = t.impactPage;

  // Approximate positions (0–100) over the island silhouette.
  const nodes = [
    { x: 42, y: 78 }, // Colombo
    { x: 46, y: 70 }, // Gampaha
    { x: 58, y: 60 }, // Kandy
    { x: 55, y: 30 }, // Anuradhapura
  ];

  return (
    <section className="bg-brand-cream py-24 sm:py-32">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Stylised island */}
          <Reveal direction="right">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
              <svg viewBox="0 0 100 125" className="h-full w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="isle" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#F8C53A" stopOpacity="0.25" />
                    <stop offset="1" stopColor="#F4B400" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                {/* island silhouette (stylised) */}
                <path
                  d="M52 8c9 4 14 14 16 26 2 11 8 18 8 30 0 16-10 30-24 34-13 4-26-4-31-16-4-10-2-20-4-31C15 66 12 54 18 42 24 30 34 20 42 12c3-3 7-5 10-4z"
                  fill="url(#isle)"
                  stroke="#F4B400"
                  strokeWidth="0.6"
                  strokeOpacity="0.4"
                />
                {nodes.map((n, i) => (
                  <g key={i}>
                    <circle cx={n.x} cy={n.y} r="4.5" fill="#F4B400" opacity="0.25">
                      <animate
                        attributeName="r"
                        values="3;7;3"
                        dur="2.6s"
                        begin={`${i * 0.4}s`}
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0.4;0;0.4"
                        dur="2.6s"
                        begin={`${i * 0.4}s`}
                        repeatCount="indefinite"
                      />
                    </circle>
                    <circle cx={n.x} cy={n.y} r="2.2" fill="#D99A00" />
                  </g>
                ))}
              </svg>
            </div>
          </Reveal>

          {/* District list */}
          <div>
            <SectionHeading
              eyebrow={d.districtsEyebrow}
              title={d.districtsTitle}
              intro={d.districtsIntro}
              align="left"
            />
            <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2">
              {d.districts.map((dist) => (
                <RevealItem key={dist.name}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-start gap-4 rounded-2xl border border-brand-charcoal/5 bg-white p-5 shadow-soft"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-yellow/15 text-brand-yellow-deep">
                      <MapPin size={18} />
                    </span>
                    <span>
                      <span className="block font-display text-lg font-semibold text-brand-charcoal">
                        {dist.name}
                      </span>
                      <span className="mt-0.5 block text-sm text-brand-charcoal/60">
                        {dist.detail}
                      </span>
                    </span>
                  </motion.div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
