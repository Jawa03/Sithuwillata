import { motion, useReducedMotion } from "framer-motion";
import Reveal, { RevealGroup, RevealItem } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "../i18n";
import { MapPin } from "./icons";

/**
 * "Across the island": district highlights beside a simplified map of
 * Sri Lanka. Drawn inline so it stays fast and works offline / prerendered.
 */
export default function Districts() {
  const { t } = useLanguage();
  const d = t.impactPage;
  const reduce = useReducedMotion();

  // Projected from each town's latitude and longitude onto the outline below.
  // Labels anchor away from neighbouring nodes so they never collide.
  // Colombo first: the routes are drawn out from it.
  const nodes = [
    { x: 25, y: 88.9, label: "Colombo", labelX: 20.5, labelY: 90.5, anchor: "end" },
    { x: 45.4, y: 78.7, label: "Kandy", labelX: 49.5, labelY: 80.2, anchor: "start" },
    { x: 57.5, y: 110.5, label: "Hambantota", labelX: 61.5, labelY: 112, anchor: "start" },
    { x: 31.7, y: 100.4, label: "Matugama", labelX: 27.5, labelY: 103.5, anchor: "end" },
    { x: 31.8, y: 65.6, label: "Nikaweratiya", labelX: 35.8, labelY: 67.1, anchor: "start" },
  ] as const;

  return (
    <section className="bg-brand-cream pb-20 sm:pb-28">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Island map */}
          <Reveal direction="right">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
              <motion.svg
                viewBox="0 0 100 125"
                className="h-full w-full"
                aria-hidden="true"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
              >
                {/* Sri Lanka, traced from real coastline points and smoothed.
                    The coast draws itself first, then the island fills in. */}
                <motion.path
                  d="M34.1 6.6 C36.5 7.8 40.1 11.9 42.9 14.5 C45.6 17.2 48.2 19.5 50.6 22.5 C52.9 25.5 55.1 29.1 57.1 32.4 C59.0 35.7 60.4 39.2 62.2 42.4 C64.0 45.5 66.2 48.6 67.9 51.4 C69.5 54.2 70.9 56.6 72.1 59.1 C73.4 61.6 74.4 63.8 75.5 66.5 C76.7 69.2 78.3 71.3 79.0 75.3 C79.6 79.3 79.9 86.0 79.5 90.3 C79.2 94.7 79.4 98.0 77.0 101.1 C74.6 104.3 68.0 107.3 65.0 109.1 C62.1 110.9 61.4 110.9 59.1 111.9 C56.8 113.0 53.9 114.4 51.4 115.3 C48.9 116.3 47.0 117.8 44.0 117.6 C41.0 117.5 36.4 116.9 33.5 114.5 C30.7 112.1 28.7 107.7 27.0 103.4 C25.2 99.2 23.7 92.7 23.0 88.9 C22.3 85.2 23.0 84.1 22.7 81.0 C22.4 77.9 21.7 74.0 21.3 70.5 C20.9 67.0 20.8 63.0 20.5 60.0 C20.1 56.9 18.9 54.6 19.3 52.0 C19.7 49.4 22.0 47.3 23.0 44.3 C24.0 41.4 24.3 37.7 25.3 34.4 C26.2 31.1 27.7 27.5 28.7 24.5 C29.6 21.4 31.2 18.1 31.0 15.9 C30.8 13.8 27.9 12.9 27.6 11.4 C27.2 9.9 27.6 7.7 28.7 6.9 C29.8 6.0 31.7 5.3 34.1 6.6 Z"
                  fill="#3A3A37"
                  stroke="#3A3A37"
                  strokeWidth="0.8"
                  strokeOpacity="0.35"
                  strokeLinejoin="round"
                  variants={{
                    hidden: { pathLength: 0, fillOpacity: 0 },
                    show: {
                      pathLength: 1,
                      fillOpacity: 0.06,
                      transition: {
                        pathLength: { duration: 1.8, ease: [0.65, 0, 0.35, 1] },
                        fillOpacity: { duration: 0.8, delay: 1.4 },
                      },
                    },
                  }}
                />
                {/* Routes out from the Colombo hub to every district reached */}
                {nodes.slice(1).map((n, i) => {
                  const hub = nodes[0];
                  const cx = (hub.x + n.x) / 2 + (n.y - hub.y) * 0.18;
                  const cy = (hub.y + n.y) / 2 - (n.x - hub.x) * 0.18;
                  return (
                    <motion.path
                      key={`route-${n.label}`}
                      d={`M${hub.x} ${hub.y} Q ${cx} ${cy} ${n.x} ${n.y}`}
                      fill="none"
                      stroke="#C98A00"
                      strokeWidth="0.7"
                      strokeLinecap="round"
                      strokeDasharray="0.1 2"
                      variants={{
                        hidden: { pathLength: 0, opacity: 0 },
                        show: {
                          pathLength: 1,
                          opacity: 1,
                          transition: { duration: 1, delay: 1.9 + i * 0.25, ease: [0.16, 1, 0.3, 1] },
                        },
                      }}
                    />
                  );
                })}
                {nodes.map((n, i) => (
                  <motion.g
                    key={n.label}
                    variants={{
                      hidden: { opacity: 0 },
                      show: {
                        opacity: 1,
                        transition: { duration: 0.6, delay: 1.6 + i * 0.25 },
                      },
                    }}
                  >
                    {/* A slow pulse, offset per district so they never beat together */}
                    {!reduce && (
                    <motion.circle
                      cx={n.x}
                      cy={n.y}
                      fill="#F4B400"
                      initial={{ r: 2, opacity: 0.5 }}
                      animate={{ r: [2, 7], opacity: [0.5, 0] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut", delay: i * 0.6 }}
                    />
                    )}
                    <circle cx={n.x} cy={n.y} r="3.2" fill="#F4B400" opacity="0.3" />
                    <circle cx={n.x} cy={n.y} r="1.6" fill="#C98A00" />
                    <text
                      x={n.labelX}
                      y={n.labelY}
                      fontSize="4.2"
                      fontWeight="600"
                      fill="#3A3A37"
                      fillOpacity="0.8"
                      textAnchor={n.anchor}
                    >
                      {n.label}
                    </text>
                  </motion.g>
                ))}
              </motion.svg>
            </div>
          </Reveal>

          {/* District list */}
          <div>
            <SectionHeading
              eyebrow={t.eyebrows.districts}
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
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-yellow/20 text-brand-ochre">
                      <MapPin size={18} />
                    </span>
                    <span>
                      <span className="block font-display text-lg font-semibold text-brand-charcoal">
                        {dist.name}
                      </span>
                      <span className="mt-0.5 block text-sm text-brand-charcoal/75">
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
