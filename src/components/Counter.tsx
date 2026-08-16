import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * GSAP-driven count-up that fires once when it scrolls into view.
 * Reusable across Impact metrics, the home trust band, and stat tiles.
 */
export default function Counter({
  value,
  suffix = "",
  prefix = "",
  className = "",
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || played) return;

    // Readers who ask for reduced motion get the final figure immediately,
    // never a ticking number.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      el.textContent = value.toLocaleString("en-US");
      setPlayed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setPlayed(true);
          const obj = { n: 0 };
          gsap.to(obj, {
            n: value,
            duration: 2,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = Math.round(obj.n).toLocaleString("en-US");
            },
          });
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, played]);

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      <span ref={ref}>0</span>
      {suffix}
    </span>
  );
}
