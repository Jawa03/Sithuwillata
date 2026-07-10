import { motion } from "framer-motion";
import Reveal, { RevealGroup, RevealItem } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../i18n";
import { MapPin } from "./icons";

/**
 * "Across the island" — district highlights beside a simplified map of
 * Sri Lanka. Drawn inline so it stays fast and works offline / prerendered.
 */
export default function Districts() {
  const { t } = useLanguage();
  const d = t.impactPage;

  // Approximate geographic positions within the silhouette below.
  // Labels anchor away from neighbouring nodes so they never collide.
  const nodes = [
    { x: 24, y: 86, label: "Colombo", labelX: 21, labelY: 92, anchor: "end" },
    { x: 28, y: 78, label: "Gampaha", labelX: 25, labelY: 76, anchor: "end" },
    { x: 43, y: 77, label: "Kandy", labelX: 48, labelY: 79, anchor: "start" },
    { x: 37, y: 46, label: "Anuradhapura", labelX: 42, labelY: 48, anchor: "start" },
  ] as const;

  return (
    <section className="bg-brand-cream section">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Island map */}
          <Reveal direction="right">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
              <svg viewBox="0 0 100 125" className="h-full w-full" aria-hidden="true">
                {/* Simplified Sri Lanka silhouette */}
                <path
                  d="M38 4
                     C34 6 28 6 26 9 C24 12 30 13 33 15
                     C30 19 24 24 22 30 C20 36 24 43 26 50
                     C27 58 24 68 23 78 C22 82 21 85 22 88
                     C23 96 27 106 32 113 C36 118 42 122 47 121
                     C54 119 61 111 66 104 C71 96 73 86 74 77
                     C75 71 73 66 72 61 C70 52 66 42 62 35
                     C58 28 52 20 48 15 C45 11 41 6 38 4 Z"
                  fill="#5E1118"
                  fillOpacity="0.07"
                  stroke="#5E1118"
                  strokeWidth="0.8"
                  strokeOpacity="0.35"
                  strokeLinejoin="round"
                />
                {nodes.map((n) => (
                  <g key={n.label}>
                    <circle cx={n.x} cy={n.y} r="4" fill="#5E1118" opacity="0.15" />
                    <circle cx={n.x} cy={n.y} r="1.9" fill="#5E1118" />
                    <text
                      x={n.labelX}
                      y={n.labelY}
                      fontSize="4.2"
                      fontWeight="600"
                      fill="#5E1118"
                      fillOpacity="0.75"
                      textAnchor={n.anchor}
                    >
                      {n.label}
                    </text>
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
                    className="flex items-start gap-4 rounded-2xl border border-brand-maroon/5 bg-white p-5 shadow-soft"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-maroon/15 text-brand-maroon-deep">
                      <MapPin size={18} />
                    </span>
                    <span>
                      <span className="block font-display text-lg font-semibold text-brand-maroon">
                        {dist.name}
                      </span>
                      <span className="mt-0.5 block text-sm text-brand-maroon/60">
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
