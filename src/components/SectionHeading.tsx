import Reveal from "./Reveal";
import { renderRich } from "../i18n";
import type { ReactNode } from "react";

/**
 * Consistent section header block. `align` and `tone` let each page keep
 * one design language while varying composition.
 */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "dark",
  className = "",
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
  className?: string;
  children?: ReactNode;
}) {
  const isLight = tone === "light";
  const alignCls =
    align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl";

  return (
    <div className={`${alignCls} ${className}`}>
      {eyebrow && (
        <Reveal>
          <span className={isLight ? "chip-dark" : "eyebrow"}>{eyebrow}</span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2
          className={`mt-5 h-display text-section ${
            isLight ? "text-white" : "text-brand-charcoal"
          }`}
        >
          {typeof title === "string" ? renderRich(title) : title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <p
            className={`mt-6 text-pretty text-lg leading-relaxed ${
              align === "center" ? "mx-auto max-w-xl" : "max-w-xl"
            } ${isLight ? "text-white/75" : "text-brand-charcoal/70"}`}
          >
            {renderRich(intro)}
          </p>
        </Reveal>
      )}
      {children}
    </div>
  );
}
