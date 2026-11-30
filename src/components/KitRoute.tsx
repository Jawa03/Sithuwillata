import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef } from "react";

// One S-curve through three stops. The two halves mirror each other, so the
// middle stop sits at half the path's length.
const PATH = "M100 130 C 230 20, 370 20, 500 110 S 770 200, 900 90";
const STOPS = [
  { x: 100, y: 130, at: 0 },
  { x: 500, y: 110, at: 0.5 },
  { x: 900, y: 90, at: 1 },
] as const;

/**
 * The journey of a kit, drawn as you scroll: a route traces itself from the
 * market to the hub to the classroom while a small wrapped parcel travels
 * along it, lighting each stop as it arrives.
 */
export default function KitRoute({ labels }: { labels: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 40%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 22, restDelta: 0.001 });

  const kitX = useMotionValue<number>(STOPS[0].x);
  const kitY = useMotionValue<number>(STOPS[0].y);

  const place = (p: number) => {
    const path = pathRef.current;
    if (!path) return;
    const point = path.getPointAtLength(Math.min(Math.max(p, 0), 1) * path.getTotalLength());
    kitX.set(point.x);
    kitY.set(point.y);
  };
  useMotionValueEvent(progress, "change", place);
  useEffect(() => place(progress.get()), []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={ref} className="relative mt-14 overflow-hidden rounded-[2rem] wash-dark px-4 pb-16 pt-6 sm:px-8 sm:pb-20">
      <svg viewBox="0 0 1000 220" className="h-auto w-full overflow-visible" aria-hidden="true">
        {/* The road ahead, faint and dashed */}
        <path d={PATH} fill="none" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
        {/* The road travelled */}
        <motion.path
          ref={pathRef}
          d={PATH}
          fill="none"
          stroke="#F4B400"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ pathLength: progress }}
        />
        {STOPS.map((stop) => (
          <Stop key={stop.x} {...stop} progress={progress} />
        ))}
        {/* The parcel */}
        <motion.g style={{ x: kitX, y: kitY }}>
          <g transform="translate(-16 -30)">
            <rect x="0" y="6" width="32" height="24" rx="4" fill="#F4B400" />
            <rect x="0" y="6" width="32" height="7" rx="3" fill="#C98A00" />
            <rect x="14" y="6" width="4" height="24" fill="#1C1C1A" fillOpacity="0.55" />
            <path d="M16 6 C 11 -1, 6 3, 16 6 C 26 3, 21 -1, 16 6" fill="none" stroke="#1C1C1A" strokeOpacity="0.6" strokeWidth="2" />
          </g>
        </motion.g>
      </svg>

      {/* Labels in HTML so they stay legible at every width */}
      <div className="absolute inset-x-4 bottom-5 flex justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70 sm:inset-x-8 sm:bottom-7 sm:text-xs">
        {labels.map((label, i) => (
          <span
            key={label}
            className={`w-1/3 ${i === 0 ? "text-left" : i === labels.length - 1 ? "text-right" : "text-center"}`}
          >
            <span className="mr-1.5 font-display text-sm normal-case tracking-normal text-brand-yellow sm:text-base">
              0{i + 1}
            </span>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function Stop({ x, y, at, progress }: { x: number; y: number; at: number; progress: MotionValue<number> }) {
  const from = Math.max(at - 0.06, 0);
  const lit = useTransform(progress, [from, at + 0.001], [0, 1]);
  const glow = useTransform(lit, [0, 1], [0, 0.22]);
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.circle r="16" fill="#F4B400" style={{ opacity: glow }} />
      <circle r="8" fill="#2A2A27" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" />
      <motion.circle r="5" fill="#F4B400" style={{ opacity: lit }} />
    </g>
  );
}
